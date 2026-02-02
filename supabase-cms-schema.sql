-- =============================================
-- Super Admin CMS Database Schema
-- =============================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- 1. User Roles Table
-- =============================================
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'admin', 'editor', 'viewer')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  UNIQUE(user_id)
);

-- Index for faster role lookups
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON user_roles(role);

-- =============================================
-- 2. Blog Posts (CMS Managed)
-- =============================================
CREATE TABLE IF NOT EXISTS blog_posts_cms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image TEXT,
  
  -- SEO Fields
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT[],
  
  -- Publishing
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  
  -- Categories & Tags
  category TEXT,
  tags TEXT[],
  
  -- Author & Timestamps
  author_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Analytics
  view_count INTEGER DEFAULT 0,
  
  -- Featured flag
  is_featured BOOLEAN DEFAULT false
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts_cms(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts_cms(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON blog_posts_cms(author_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts_cms(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts_cms(category);

-- =============================================
-- 3. Media Library
-- =============================================
CREATE TABLE IF NOT EXISTS media_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  storage_path TEXT NOT NULL,
  
  -- File info
  size_bytes INTEGER,
  mime_type TEXT,
  width INTEGER,
  height INTEGER,
  
  -- Upload info
  uploaded_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Organization
  folder TEXT DEFAULT 'uploads',
  alt_text TEXT,
  caption TEXT
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_media_library_uploaded_by ON media_library(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_media_library_folder ON media_library(folder);
CREATE INDEX IF NOT EXISTS idx_media_library_created_at ON media_library(created_at DESC);

-- =============================================
-- 4. Content History (Version Control)
-- =============================================
CREATE TABLE IF NOT EXISTS content_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content_type TEXT NOT NULL CHECK (content_type IN ('blog_post', 'page', 'course')),
  content_id UUID NOT NULL,
  snapshot JSONB NOT NULL,
  edited_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index
CREATE INDEX IF NOT EXISTS idx_content_history_content ON content_history(content_type, content_id, created_at DESC);

-- =============================================
-- 5. Row Level Security (RLS) Policies
-- =============================================

-- Enable RLS
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts_cms ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_history ENABLE ROW LEVEL SECURITY;

-- User Roles Policies
CREATE POLICY "Super admins can view all roles"
  ON user_roles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can insert roles"
  ON user_roles FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can update roles"
  ON user_roles FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'super_admin'
    )
  );

-- Blog Posts Policies
CREATE POLICY "Anyone can view published posts"
  ON blog_posts_cms FOR SELECT
  USING (status = 'published' OR auth.uid() IS NOT NULL);

CREATE POLICY "Admins can insert posts"
  ON blog_posts_cms FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role IN ('super_admin', 'admin', 'editor')
    )
  );

CREATE POLICY "Admins can update posts"
  ON blog_posts_cms FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role IN ('super_admin', 'admin', 'editor')
    )
  );

CREATE POLICY "Super admins can delete posts"
  ON blog_posts_cms FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'super_admin'
    )
  );

-- Media Library Policies
CREATE POLICY "Anyone can view media"
  ON media_library FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can upload media"
  ON media_library FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Uploaders can delete their media"
  ON media_library FOR DELETE
  USING (uploaded_by = auth.uid() OR 
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'super_admin'
    )
  );

-- Content History Policies
CREATE POLICY "Admins can view history"
  ON content_history FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role IN ('super_admin', 'admin')
    )
  );

-- =============================================
-- 6. Helper Functions
-- =============================================

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = user_uuid AND role IN ('super_admin', 'admin', 'editor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is super admin
CREATE OR REPLACE FUNCTION is_super_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = user_uuid AND role = 'super_admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for blog_posts_cms
CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON blog_posts_cms
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- 7. Initial Super Admin Setup
-- =============================================
-- Run this AFTER you create your first user account
-- Replace 'YOUR_USER_EMAIL' with your actual email

/*
-- INSERT YOUR SUPER ADMIN
INSERT INTO user_roles (user_id, role, created_by)
SELECT id, 'super_admin', id
FROM auth.users
WHERE email = 'YOUR_USER_EMAIL'
ON CONFLICT (user_id) DO NOTHING;
*/

-- =============================================
-- 8. Sample Data (Optional - for testing)
-- =============================================

/*
-- Insert sample blog post
INSERT INTO blog_posts_cms (
  title, slug, excerpt, content, status, author_id, category, tags
)
SELECT
  'Getting Started with n8n Automation',
  'getting-started-n8n-automation',
  'Learn the basics of n8n workflow automation in this comprehensive guide.',
  '# Getting Started with n8n\n\nLearn how to build powerful automations...',
  'published',
  id,
  'Tutorials',
  ARRAY['n8n', 'automation', 'tutorial']
FROM auth.users
WHERE email = 'YOUR_USER_EMAIL'
LIMIT 1;
*/
