# 🌍 Hreflang Implementation Guide

## What is Hreflang?

Hreflang tags tell Google which language and regional version of a page to show users based on their location and language preferences.

**Use Case**: Your site has content in both **English** and **Bangla (Bengali)**.

---

## Implementation Options

### Option 1: HTML Tags (Recommended for Single Pages)

Add to `<head>` section of each page:

```html
<!-- English version (default) -->
<link rel="alternate" hreflang="en" href="https://yourwebsite.com/page" />

<!-- Bangla version -->
<link rel="alternate" hreflang="bn" href="https://yourwebsite.com/bn/page" />

<!-- Fallback for undefined languages -->
<link rel="alternate" hreflang="x-default" href="https://yourwebsite.com/page" />
```

### Option 2: Sitemap (Recommended for Multiple Pages)

Add to your sitemap:

```xml
<url>
  <loc>https://yourwebsite.com/courses</loc>
  <xhtml:link 
    rel="alternate" 
    hreflang="en" 
    href="https://yourwebsite.com/courses"/>
  <xhtml:link 
    rel="alternate" 
    hreflang="bn" 
    href="https://yourwebsite.com/bn/courses"/>
  <xhtml:link 
    rel="alternate" 
    hreflang="x-default" 
    href="https://yourwebsite.com/courses"/>
</url>
```

### Option 3: HTTP Headers (For Non-HTML Resources)

```
Link: <https://yourwebsite.com/courses>; rel="alternate"; hreflang="en"
Link: <https://yourwebsite.com/bn/courses>; rel="alternate"; hreflang="bn"
```

---

## Recommended Strategy for Your Site

### Step 1: URL Structure

Choose one:

**A. Subdirectory (Recommended)**
- English: `yourwebsite.com/courses`
- Bangla: `yourwebsite.com/bn/courses`

**B. Subdomain**
- English: `yourwebsite.com/courses`
- Bangla: `bn.yourwebsite.com/courses`

**C. Query Parameter** (Not recommended for SEO)
- English: `yourwebsite.com/courses?lang=en`
- Bangla: `yourwebsite.com/courses?lang=bn`

---

### Step 2: Create Hreflang Component

Create `components/seo/HreflangTags.tsx`:

```tsx
import React from 'react';

interface HreflangTagsProps {
  currentLang?: 'en' | 'bn';
  path: string; // e.g., '/courses'
}

export const HreflangTags: React.FC<HreflangTagsProps> = ({ 
  currentLang = 'en', 
  path 
}) => {
  const baseUrl = 'https://yourwebsite.com';
  
  return (
    <>
      {/* English version */}
      <link 
        rel="alternate" 
        hrefLang="en" 
        href={`${baseUrl}${path}`} 
      />
      
      {/* Bangla version */}
      <link 
        rel="alternate" 
        hrefLang="bn" 
        href={`${baseUrl}/bn${path}`} 
      />
      
      {/* English for Bangladesh */}
      <link 
        rel="alternate" 
        hrefLang="en-BD" 
        href={`${baseUrl}${path}`} 
      />
      
      {/* Bangla for Bangladesh */}
      <link 
        rel="alternate" 
        hrefLang="bn-BD" 
        href={`${baseUrl}/bn${path}`} 
      />
      
      {/* Default fallback */}
      <link 
        rel="alternate" 
        hrefLang="x-default" 
        href={`${baseUrl}${path}`} 
      />
    </>
  );
};
```

### Step 3: Use in SEOMeta Component

Update `components/seo/SEOMeta.tsx`:

```tsx
import { HreflangTags } from './HreflangTags';

export const SEOMeta: React.FC<SEOMetaProps> = ({ 
  title, 
  description, 
  url,
  lang = 'en',
  // ... other props
}) => {
  const location = useLocation();
  
  return (
    <>
      {/* Existing meta tags */}
      
      {/* Add hreflang */}
      <HreflangTags currentLang={lang} path={location.pathname} />
    </>
  );
};
```

---

## Step 4: Language Switcher Component

Create `components/LanguageSwitcher.tsx`:

```tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const LanguageSwitcher: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const currentLang = location.pathname.startsWith('/bn') ? 'bn' : 'en';
  
  const switchLanguage = (lang: 'en' | 'bn') => {
    if (lang === 'bn') {
      // Add /bn prefix
      const newPath = location.pathname.startsWith('/bn') 
        ? location.pathname 
        : `/bn${location.pathname}`;
      navigate(newPath);
    } else {
      // Remove /bn prefix
      const newPath = location.pathname.replace(/^\/bn/, '') || '/';
      navigate(newPath);
    }
  };
  
  return (
    <div className="flex gap-2">
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1 rounded ${
          currentLang === 'en' ? 'bg-accent-violet text-white' : 'bg-gray-100'
        }`}
      >
        English
      </button>
      <button
        onClick={() => switchLanguage('bn')}
        className={`px-3 py-1 rounded ${
          currentLang === 'bn' ? 'bg-accent-violet text-white' : 'bg-gray-100'
        }`}
      >
        বাংলা
      </button>
    </div>
  );
};
```

---

## Step 5: Create Bangla Routes

Add to `App.tsx`:

```tsx
<Routes>
  {/* English routes */}
  <Route path="/" element={<HomePage />} />
  <Route path="/courses" element={<CoursePage />} />
  
  {/* Bangla routes */}
  <Route path="/bn" element={<HomePage lang="bn" />} />
  <Route path="/bn/courses" element={<CoursePage lang="bn" />} />
</Routes>
```

---

## Step 6: Update Sitemap Generator

Modify `generate-sitemap.js`:

```javascript
function generateMainSitemap() {
  const urls = [];
  
  staticPages.forEach(page => {
    // English version
    urls.push({
      url: `${WEBSITE_URL}${page}`,
      changefreq: 'weekly',
      priority: page === '/' ? '1.0' : '0.8',
      links: [
        { lang: 'en', url: `${WEBSITE_URL}${page}` },
        { lang: 'bn', url: `${WEBSITE_URL}/bn${page}` },
        { lang: 'x-default', url: `${WEBSITE_URL}${page}` }
      ]
    });
    
    // Bangla version
    urls.push({
      url: `${WEBSITE_URL}/bn${page}`,
      changefreq: 'weekly',
      priority: page === '/' ? '1.0' : '0.8',
      links: [
        { lang: 'en', url: `${WEBSITE_URL}${page}` },
        { lang: 'bn', url: `${WEBSITE_URL}/bn${page}` },
        { lang: 'x-default', url: `${WEBSITE_URL}${page}` }
      ]
    });
  });
  
  // Generate XML with xhtml:link annotations
  return buildXML(urls);
}
```

---

## Testing Hreflang

### 1. Google Search Console

1. Submit both language versions
2. Go to International Targeting → Language
3. Check for hreflang errors

### 2. Hreflang Validator

Use: https://technicalseo.com/tools/hreflang/

### 3. Manual Check

View page source and search for `hreflang`:

```html
<link rel="alternate" hreflang="en" href="..." />
<link rel="alternate" hreflang="bn" href="..." />
```

---

## Common Mistakes to Avoid

❌ **Don't**: Mix URL structures
```html
<!-- Bad: inconsistent -->
<link rel="alternate" hreflang="en" href="/courses" />
<link rel="alternate" hreflang="bn" href="/bn-courses" />
```

✅ **Do**: Keep consistent structure
```html
<!-- Good: consistent -->
<link rel="alternate" hreflang="en" href="/courses" />
<link rel="alternate" hreflang="bn" href="/bn/courses" />
```

❌ **Don't**: Forget x-default
❌ **Don't**: Use language detector redirects (bad for SEO)
❌ **Don't**: Forget to link back (en → bn AND bn → en)

✅ **Do**: Include all language versions on every page
✅ **Do**: Use ISO language codes (en, bn, en-BD, bn-BD)
✅ **Do**: Include x-default for undefined languages

---

## Language Code Reference

- `en` - English (global)
- `en-US` - English (United States)
- `en-GB` - English (United Kingdom)
- `en-BD` - English (Bangladesh)
- `bn` - Bangla/Bengali (global)
- `bn-BD` - Bangla (Bangladesh)
- `x-default` - Default fallback

---

## Quick Implementation Checklist

- [ ] Choose URL structure (subdirectory recommended)
- [ ] Create HreflangTags component
- [ ] Add to SEOMeta component
- [ ] Create language switcher
- [ ] Add Bangla routes to App.tsx
- [ ] Update sitemap generator
- [ ] Test with hreflang validator
- [ ] Submit to Google Search Console

---

## Need Help?

Check these resources:
- [Google Hreflang Guide](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Hreflang Validator](https://technicalseo.com/tools/hreflang/)

Good luck with your multilingual SEO! 🌍
