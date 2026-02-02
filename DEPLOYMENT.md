# 🚀 Quick Deployment Guide

## Before You Deploy ✅

### 1. Update Domain URLs (CRITICAL!)

Find and replace `https://yourwebsite.com` with your actual domain in these files:

```bash
# Files to update:
1. index.html (line 12, 22, 33, etc.)
2. generate-sitemap.js (line 6: WEBSITE_URL)
3. public/robots.txt (line 10: Sitemap URL)
4. netlify.toml (line 48: redirect URL)
5. components/seo/*.tsx (default URLs)
```

**Quick Find & Replace** (VS Code):
- Press `Ctrl+Shift+H`
- Find: `https://yourwebsite.com`
- Replace: `https://your-actual-domain.com`
- Replace All

---

###  2. Generate Sitemaps

```bash
npm run generate:sitemap
```

This creates:
- `sitemap.xml` (index)
- `sitemap_pages.xml`
- `sitemap_blog.xml`
- `sitemap_images.xml`

---

### 3. Build for Production

```bash
npm run build
```

Check the `dist/` folder for:
- ✅ Optimized images
- ✅ Code-split bundles
- ✅ Service worker
- ✅ Manifest.json

---

## Deployment Options

### Option A: Netlify (Recommended)

1. **Connect Repository**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

2. **Configure Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variables: Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

3. **Custom Domain**
- Go to Domain settings
   - Add your domain
   - Update DNS records

---

### Option B: Vercel

1. **Import Project**
   ```bash
   npm i -g vercel
   vercel login
   vercel --prod
   ```

2. **Configure**
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

---

## Post-Deployment Checklist

### Google Search Console

1. **Add Property**
   - Go to https://search.google.com/search-console
   - Add your domain
   - Verify ownership (DNS/HTML file)

2. **Submit Sitemap**
   ```
   https://your-domain.com/sitemap.xml
   ```

3. **Request Indexing**
   - Submit homepage
   - Submit top 10 blog posts

---

### Bing Webmaster Tools

1. **Verify Site**
   - Go to https://www.bing.com/webmasters
   - Add site
   - Import from Google (easier!)

2. **Submit Sitemap**
   ```
   https://your-domain.com/sitemap.xml
   ```

---

## Testing After Deployment

### 1. Rich Results Test
```
https://search.google.com/test/rich-results
```
Test any blog post URL. Should show:
- ✅ Article
- ✅ FAQPage
- ✅ BreadcrumbList

### 2. Mobile-Friendly Test
```
https://search.google.com/test/mobile-friendly
```

### 3. PageSpeed Insights
```
https://pagespeed.web.dev/
```
Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

### 4. Security Headers
```
https://securityheaders.com/
```
Should show A+ grade with all headers green.

---

## Quick Verification Commands

```bash
# Test PWA
npm run preview
# Open http://localhost:4173 in Chrome
# DevTools → Application → check Manifest & Service Worker

# Test Build Size
npm run build
# Check dist/ folder size (should be < 5MB)

# Test Lighthouse
npx lighthouse http://localhost:4173 --view
```

---

## Common Issues & Fixes

### Issue: "404 on blog posts"
**Fix**: Netlify/Vercel needs redirect rules
```toml
# netlify.toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue: "Environment variables not working"
**Fix**: Add to hosting platform
- Netlify: Site settings → Environment variables
- Vercel: Project settings → Environment Variables

### Issue: "Images not optimized"
**Fix**: Run build again
```bash
npm run build
```

---

## Monitoring Setup

### 1. Google Analytics (Optional)

Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. Search Console Monitoring

Track these metrics weekly:
- Total clicks
- Average position
- Click-through rate
- Impressions

---

## Success Metrics

After 2 weeks, you should see:
- ✅ All pages indexed
- ✅ Rich snippets appearing
- ✅ Position improvements
- ✅ Click-through rate increase

After 1 month:
- ✅ Featured snippets (position #0)
- ✅ Local pack appearances
- ✅ 30%+ organic traffic increase

---

## Need Help?

### Resources
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Google Search Console Help](https://support.google.com/webmasters)

### Support
- Check `SEO-FIXES.md` for detailed implementation guide
- Review `walkthrough.md` for what's been implemented
- Check `task.md` for remaining tasks

---

**Ready to Deploy?** 🚀

1. Update domain URLs
2. Generate sitemaps
3. Build production
4. Deploy to Netlify/Vercel
5. Submit to Search Console
6. Monitor results!

Good luck! 🎉
