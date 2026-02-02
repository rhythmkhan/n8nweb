# 🧪 SEO Testing Guide

Complete testing checklist before and after deployment.

---

## 🔴 Pre-Deployment Testing (Local)

### 1. Build Test

```bash
npm run build
```

**Check**:
- ✅ Build completes without errors
- ✅ `dist/` folder created
- ✅ No console warnings about missing dependencies
- ✅ Bundle size reasonable (< 5 MB)

---

### 2. Preview Test

```bash
npm run preview
```

Visit: `http://localhost:4173`

**Check**:
- ✅ Homepage loads
- ✅ All routes work (courses, blog, locations)
- ✅ Images load correctly
- ✅ No console errors
- ✅ Mobile responsive (resize browser)

---

### 3. Lighthouse Audit (Local)

```bash
npx lighthouse http://localhost:4173 --view
```

**Target Scores**:
- Performance: **90+**
- Accessibility: **95+**
- Best Practices: **95+**
- SEO: **100**

**If below targets**:
- Performance < 90 → Check image sizes, code splitting
- Accessibility < 95 → Check alt texts, ARIA labels
- Best Practices < 95 → Check HTTPS, console errors
- SEO < 100 → Check meta tags, structured data

---

### 4. Structured Data Test

**Tool**: https://search.google.com/test/rich-results

**Test URLs** (use localhost:4173):
- Homepage
- 2-3 blog posts
- Course page
- Location page (Dhaka/Chittagong/Sylhet)

**Expected Results**:
- ✅ FAQPage detected (if FAQ present)
- ✅ Article detected (blog posts)
- ✅ BreadcrumbList detected
- ✅ LocalBusiness detected (location pages)
- ✅ Course detected (course pages)
- ✅ No errors, only warnings OK

---

### 5. Mobile-Friendly Test

**Tool**: https://search.google.com/test/mobile-friendly

**Test**: Homepage URL (localhost won't work, test after deploy)

**Expected**:
- ✅ "Page is mobile friendly"
- ✅ Text readable without zooming
- ✅ Tap targets appropriately sized
- ✅ Content sized to viewport

---

### 6. Sitemap Validation

**Check files exist**:
```bash
ls public/sitemap*.xml
```

**Expected**:
- ✅ `sitemap.xml` (index)
- ✅ `sitemap_pages.xml`
- ✅ `sitemap_blog.xml`
- ✅ `sitemap_images.xml`

**Validate XML**:
- Open each file in browser
- Should display as structured XML
- No "malformed XML" errors

**Check URLs**:
- All URLs should start with `https://yourwebsite.com` (or your domain)
- 43 total URLs expected

---

### 7. PWA Test (Local)

**Chrome DevTools → Application tab**:

**Check**:
- ✅ Manifest loads (`manifest.webmanifest`)
- ✅ Service Worker registered
- ✅ "Add to Home Screen" installable
- ✅ Offline page works (go offline, reload)

---

## 🟢 Post-Deployment Testing (Production)

### 1. Deployment Verification

**Check**:
- ✅ Site accessible at your domain
- ✅ HTTPS working (green padlock)
- ✅ All pages load
- ✅ Images display
- ✅ No 404 errors

---

### 2. Security Headers Test

**Tool**: https://securityheaders.com

**Test**: `https://yourdomain.com`

**Expected**:
- ✅ **A+ grade**
- ✅ Content-Security-Policy present
- ✅ Strict-Transport-Security present
- ✅ X-Frame-Options: DENY
- ✅ X-Content-Type-Options: nosniff

**If not A+**:
- Check `netlify.toml` deployed correctly
- Verify hosting platform supports custom headers
- Re-deploy if needed

---

### 3. Rich Results Test (Production)

**Tool**: https://search.google.com/test/rich-results

**Test**:
- `https://yourdomain.com` (homepage)
- `https://yourdomain.com/[blog-post-slug]` (2-3 posts)
- `https://yourdomain.com/course`
- `https://yourdomain.com/n8n-training-dhaka`

**Expected**: Same as local test, but with production URLs

---

### 4. PageSpeed Insights (Production)

**Tool**: https://pagespeed.web.dev

**Test**: `https://yourdomain.com`

**Check both**:
- Mobile score
- Desktop score

**Target**:
- Mobile: **85+** (harder due to network)
- Desktop: **95+**

**Core Web Vitals** (all green):
- ✅ LCP (Largest Contentful Paint) < 2.5s
- ✅ FID (First Input Delay) < 100ms
- ✅ CLS (Cumulative Layout Shift) < 0.1

---

### 5. Social Media Preview Test

#### Facebook

**Tool**: https://developers.facebook.com/tools/debug/

**Test**: Your homepage and blog post URLs

**Check**:
- ✅ OG image displays (1200x630)
- ✅ Title shows correctly
- ✅ Description shows correctly
- ✅ No errors

**If issues**:
- Click "Scrape Again" (Facebook caches)
- Check OG meta tags in view-source

---

#### Twitter

**Tool**: https://cards-dev.twitter.com/validator

**Test**: Homepage and blog URLs

**Check**:
- ✅ Card preview displays
- ✅ Summary with Large Image format
- ✅ Image displays
- ✅ Title and description correct

---

#### LinkedIn

**Tool**: https://www.linkedin.com/post-inspector/

**Test**: Your URLs

**Check**:
- ✅ Preview displays correctly
- ✅ Image loads
- ✅ No errors

---

### 6. Search Console Verification

**Setup** (if not done):
1. Go to https://search.google.com/search-console
2. Add property → Enter domain
3. Verify ownership (DNS or HTML file)

**After 24 hours, check**:
- ✅ Sitemap submitted
- ✅ URLs discovered
- ✅ No coverage errors
- ✅ No mobile usability issues

---

### 7. Google Analytics Test

**If GA installed**:

1. Visit your site
2. Open GA Realtime report
3. **Check**:
   - ✅ You appear in "Users by Page Title"
   - ✅ Page views tracked
   - ✅ No errors in browser console

**Test event tracking** (if implemented):
- Click buttons
- Check GA Realtime → Events

---

### 8. Indexing Test

**Google Search**:
```
site:yourdomain.com
```

**After 1 week**:
- ✅ Homepage indexed
- ✅ Key pages indexed (5-10 pages)

**After 1 month**:
- ✅ Most pages indexed (30+ pages)

**If not indexing**:
- Check robots.txt not blocking
- Submit URLs manually in Search Console
- Request indexing

---

### 9. Mobile Device Test

**Test on real devices**:
- **iPhone** (iOS Safari)
- **Android** (Chrome)

**Check**:
- ✅ Loads in < 3 seconds
- ✅ All buttons clickable
- ✅ Forms work
- ✅ No horizontal scroll
- ✅ Text readable without zoom
- ✅ PWA installable (Add to Home Screen)

---

### 10. Cross-Browser Test

**Browsers**:
- Chrome
- Firefox
- Safari
- Edge

**Check**:
- ✅ Site displays correctly
- ✅ All features work
- ✅ No console errors

**Tools**:
- browserstack.com (paid, but has free trial)
- Or test manually

---

## 📋 Testing Checklist Template

```markdown
## Pre-Deployment

- [ ] Build completes (`npm run build`)
- [ ] Preview works (`npm run preview`)
- [ ] Lighthouse scores: P:___ A:___ BP:___ SEO:___
- [ ] Structured data valid (Rich Results Test)
- [ ] Sitemaps generated (4 files)
- [ ] PWA installable

## Post-Deployment

- [ ] Site live at domain
- [ ] HTTPS working
- [ ] Security headers: A+ grade
- [ ] PageSpeed Mobile: ___ Desktop: ___
- [ ] Facebook preview works
- [ ] Twitter card works
- [ ] Search Console setup
- [ ] GA tracking works
- [ ] Mobile device tested
- [ ] Sitemap submitted

## Week 1 Check

- [ ] 10+ pages indexed
- [ ] No Search Console errors
- [ ] GA traffic recording
- [ ] No security issues

## Month 1 Check

- [ ] 30+ pages indexed
- [ ] Rich snippets showing
- [ ] Organic traffic growing
- [ ] No technical issues
```

---

## 🚨 Common Issues & Fixes

### Issue: Lighthouse Performance < 90

**Causes**:
- Large images
- Too much JavaScript
- Render-blocking resources

**Fixes**:
1. Compress images (use tinypng.com)
2. Add lazy loading: `<img loading="lazy" />`
3. Check bundle size: `npm run build` (should be < 500KB per chunk)

---

### Issue: Rich Results Not Detected

**Causes**:
- Schema syntax errors
- Missing required fields
- Schema not in `<head>` or `<body>`

**Fixes**:
1. Test with Rich Results Test
2. Check browser console for JSON errors
3. View page source, verify schema present

---

### Issue: Security Headers Not A+

**Causes**:
- `netlify.toml` not deployed
- Hosting platform doesn't support headers
- Conflicting headers

**Fixes**:
1. Verify `netlify.toml` in deployed files
2. Check hosting docs for custom headers
3. Test with curl: `curl -I https://yourdomain.com`

---

### Issue: PWA Not Installing

**Causes**:
- Manifest invalid
- Service worker not registered
- HTTPS not working

**Fixes**:
1. Check DevTools → Application → Manifest
2. Verify service worker in DevTools → Application → Service Workers
3. Ensure HTTPS (PWA requires it)

---

### Issue: Pages Not Indexing

**Causes**:
- robots.txt blocking
- No sitemap submitted
- Low-quality content
- Crawl budget issues

**Fixes**:
1. Check robots.txt allows Googlebot
2. Submit sitemap in Search Console
3. Request indexing manually
4. Add more internal links

---

## 🎯 Success Criteria

**Week 1**:
- ✅ All tests passing
- ✅ 10+ pages indexed
- ✅ No critical errors

**Month 1**:
- ✅ 30+ pages indexed
- ✅ Rich snippets showing
- ✅ 90+ Lighthouse scores
- ✅ Organic traffic visible

**Month 3**:
- ✅ All 43 URLs indexed
- ✅ Featured snippets
- ✅ Local pack appearances
- ✅ Traffic growing 10%+ monthly

---

## 💡 Pro Tips

1. **Test early, test often** - Don't wait until deployment
2. **Use Incognito mode** - Avoid cached results
3. **Test on real devices** - Simulators aren't perfect
4. **Monitor weekly** - Catch issues early
5. **Document results** - Track improvements over time

---

**Happy testing! 🧪✅**
