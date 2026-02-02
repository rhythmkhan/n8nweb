import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Upload, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';
import { useAuth } from '../../components/AuthContext';

interface BlogPostData {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featured_image: string;
    meta_title: string;
    meta_description: string;
    meta_keywords: string[];
    status: 'draft' | 'published' | 'archived';
    category: string;
    tags: string[];
    is_featured: boolean;
}

const BlogEditorPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState<BlogPostData>({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: '',
        meta_title: '',
        meta_description: '',
        meta_keywords: [],
        status: 'draft',
        category: '',
        tags: [],
        is_featured: false
    });

    useEffect(() => {
        if (id && id !== 'new') {
            fetchPost();
        }
    }, [id]);

    const fetchPost = async () => {
        if (!supabase || !id) return;

        try {
            const { data, error } = await supabase
                .from('blog_posts_cms')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            if (data) {
                setFormData(data);
            }
        } catch (error) {
            console.error('Error fetching post:', error);
            alert('Failed to load post');
        }
    };

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    };

    const handleTitleChange = (title: string) => {
        setFormData({
            ...formData,
            title,
            slug: formData.slug || generateSlug(title),
            meta_title: formData.meta_title || title
        });
    };

    const handleSave = async (newStatus?: 'draft' | 'published') => {
        if (!supabase || !user) return;

        setSaving(true);

        try {
            const postData = {
                ...formData,
                status: newStatus || formData.status,
                author_id: user.id,
                published_at: newStatus === 'published' ? new Date().toISOString() : formData.status === 'published' ? formData['published_at'] : null
            };

            if (id && id !== 'new') {
                // Update existing post
                const { error } = await supabase
                    .from('blog_posts_cms')
                    .update(postData)
                    .eq('id', id);

                if (error) throw error;
            } else {
                // Create new post
                const { data, error } = await supabase
                    .from('blog_posts_cms')
                    .insert([postData])
                    .select()
                    .single();

                if (error) throw error;

                // Redirect to edit page with new ID
                if (data) {
                    navigate(`/admin/blog/edit/${data.id}`, { replace: true });
                }
            }

            alert(newStatus === 'published' ? 'Published!' : 'Saved!');
        } catch (error) {
            console.error('Error saving post:', error);
            alert('Failed to save post');
        } finally {
            setSaving(false);
        }
    };

    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/admin/blog" className="text-gray-400 hover:text-gray-600">
                                    <ArrowLeft size={24} />
                                </Link>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">
                                        {id && id !== 'new' ? 'Edit Post' : 'New Post'}
                                    </h1>
                                    <p className="text-sm text-gray-500">
                                        {formData.status === 'published' ? 'Published' : 'Draft'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleSave('draft')}
                                    disabled={saving}
                                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
                                >
                                    <Save size={16} className="inline mr-2" />
                                    Save Draft
                                </button>
                                <button
                                    onClick={() => handleSave('published')}
                                    disabled={saving || !formData.title}
                                    className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
                                >
                                    {formData.status === 'published' ? 'Update' : 'Publish'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Editor */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Title */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => handleTitleChange(e.target.value)}
                                    placeholder="Enter post title..."
                                    className="w-full text-3xl font-bold border-0 focus:ring-0 p-0 placeholder-gray-300"
                                />
                            </div>

                            {/* Content Editor */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Content *
                                </label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Write your content here... (Markdown supported)"
                                    rows={20}
                                    className="w-full border border-gray-200 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                                />
                                <p className="text-xs text-gray-500 mt-2">
                                    Tip: Use markdown formatting. ** for bold, * for italic, # for headings
                                </p>
                            </div>

                            {/* Excerpt */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Excerpt
                                </label>
                                <textarea
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    placeholder="Short description for previews..."
                                    rows={3}
                                    className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Status & Settings */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-4">Settings</h3>

                                {/* Slug */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        URL Slug
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.slug}
                                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>

                                {/* Category */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        placeholder="e.g., Tutorials"
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>

                                {/* Tags */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tags (comma-separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tags.join(', ')}
                                        onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()) })}
                                        placeholder="n8n, automation, tutorial"
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>

                                {/* Featured */}
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_featured}
                                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                                        className="rounded"
                                    />
                                    <span className="text-sm text-gray-700">Featured Post</span>
                                </label>
                            </div>

                            {/* SEO */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-4">SEO</h3>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Meta Title
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.meta_title}
                                        onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                                        placeholder="Leave blank to use post title"
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Meta Description
                                    </label>
                                    <textarea
                                        value={formData.meta_description}
                                        onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                                        placeholder="SEO description..."
                                        rows={3}
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Keywords (comma-separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.meta_keywords.join(', ')}
                                        onChange={(e) => setFormData({ ...formData, meta_keywords: e.target.value.split(',').map(k => k.trim()) })}
                                        placeholder="keyword1, keyword2"
                                        className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Featured Image */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-4">Featured Image</h3>
                                <input
                                    type="text"
                                    value={formData.featured_image}
                                    onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                                    placeholder="Image URL..."
                                    className="w-full border border-gray-200 rounded-lg p-2 text-sm mb-2"
                                />
                                {formData.featured_image && (
                                    <img src={formData.featured_image} alt="Featured" className="w-full rounded-lg mt-2" />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default BlogEditorPage;
