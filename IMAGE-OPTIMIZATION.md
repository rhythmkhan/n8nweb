# 🖼️ Image Optimization & Lazy Loading Guide

Optimize images for better performance and SEO.

---

## 📝 Quick Implementation: Lazy Loading

### Step 1: Add to All Images

Find all `<img>` tags and add `loading="lazy"`:

```tsx
// Before
<img src="/path/to/image.jpg" alt="Description" />

// After
<img src="/path/to/image.jpg" alt="Description" loading="lazy" />
```

**That's it!** Browser handles the rest.

---

## 🔍 Where to Add Lazy Loading

### Priority Files to Update:

1. **Blog Posts** - `pages/BlogPostPage.tsx`
2. **Homepage** - `pages/HomePage.tsx`
3. **Location Pages** - `pages/DhakaPage.tsx`, etc.
4. **Course Pages** - `pages/CoursePage.tsx`, etc.

### Search & Replace

**VS Code**:
1. Press `Ctrl+Shift+F` (Find in Files)
2. Find: `<img`
3. Manually add `loading="lazy"` to each

**Or use regex** (advanced):
- Find: `<img (.*?)>`
- Replace: `<img $1 loading="lazy">`
- **⚠️ Test carefully** - might break some images

---

## ⚡ When NOT to Lazy Load

**Don't lazy load**:
- Logo in header
- Hero images (above the fold)
- First 2-3 images on page

**Why**: Lazy loading delays load, hurts LCP (Largest Contentful Paint)

**Example**:
```tsx
{/* Hero - NO lazy loading */}
<img src="/hero.jpg" alt="Hero" />

{/* Below fold - YES lazy loading */}
<img src="/feature1.jpg" alt="Feature 1" loading="lazy" />
<img src="/feature2.jpg" alt="Feature 2" loading="lazy" />
```

---

## 🎨 Image Optimization Best Practices

### 1. Compress Before Upload

**Tools**:
- **TinyPNG** - https://tinypng.com (free, 80% compression)
- **Squoosh** - https://squoosh.app (Google, advanced)
- **ImageOptim** - Mac app

**Target**:
- JPEG/PNG: < 200 KB
- WebP: < 150 KB
- Icons/thumbnails: < 50 KB

---

### 2. Use Modern Formats

**WebP** - 30% smaller than JPEG:

```tsx
<picture>
  <source srcSet="/image.webp" type="image/webp" />
  <img src="/image.jpg" alt="Fallback" loading="lazy" />
</picture>
```

**AVIF** - Even smaller (50% vs JPEG):

```tsx
<picture>
  <source srcSet="/image.avif" type="image/avif" />
  <source srcSet="/image.webp" type="image/webp" />
  <img src="/image.jpg" alt="Fallback" loading="lazy" />
</picture>
```

---

### 3. Responsive Images

Serve different sizes for mobile vs desktop:

```tsx
<img
  src="/image-small.jpg"
  srcSet="
    /image-small.jpg 400w,
    /image-medium.jpg 800w,
    /image-large.jpg 1200w
  "
  sizes="(max-width: 640px) 400px, (max-width: 1024px) 800px, 1200px"
  alt="Description"
  loading="lazy"
/>
```

**Explanation**:
- `400w` - Image is 400px wide
- `sizes` - Browser picks appropriate size
- Mobile loads small, desktop loads large

---

### 4. Proper Dimensions

Always specify width & height to prevent layout shift:

```tsx
<img
  src="/image.jpg"
  width="800"
  height="600"
  alt="Description"
  loading="lazy"
/>
```

**Benefits**:
- Prevents CLS (Cumulative Layout Shift)
- Improves Lighthouse score
- Better UX (no jumping content)

---

## 🚀 Vite Image Optimization (Already Set Up!)

Your `vite.config.ts` already has `ViteImageOptimizer`:

```ts
ViteImageOptimizer({
  png: { quality: 80 },
  jpeg: { quality: 80 },
  jpg: { quality: 80 },
  webp: { quality: 80 },
})
```

**Automatic**:
- Images in `public/` compressed on build
- No manual work needed
- 20-40% size reduction

---

## 📋 Image Optimization Checklist

### Before Upload
- [ ] Compress with TinyPNG
- [ ] Resize to max needed size (e.g., 1200px wide)
- [ ] Convert to WebP (optional but recommended)
- [ ] Add descriptive filename (seo-friendly-name.jpg)

### In Code
- [ ] Add `loading="lazy"` (except above-fold)
- [ ] Add `width` and `height` attributes
- [ ] Add descriptive `alt` text
- [ ] Use `srcSet` for responsive images (optional)

### After Build
- [ ] Verify compressed in `dist/`
- [ ] Test page load speed
- [ ] Check Lighthouse performance score

---

## 🎯 Image SEO Best Practices

### 1. Descriptive Filenames

```
❌ Bad: img001.jpg, screenshot.png, photo.jpg
✅ Good: n8n-automation-tutorial.jpg, dhaka-office.png
```

### 2. Alt Text

```tsx
❌ Bad: <img alt="image" />
❌ Bad: <img alt="" />
✅ Good: <img alt="n8n workflow automation dashboard" />
```

**Tips**:
- Describe the image content
- Include keywords naturally
- Keep under 125 characters
- Don't start with "image of" or "picture of"

### 3. Image Sitemap (Optional)

Already set up in `generate-sitemap.js`:

```js
// sitemap_images.xml includes:
{ loc: '/logo.png', caption: 'The N8N BD Logo' }
```

**To add more**:
- Edit `generate-sitemap.js`
- Add images to `images` array
- Run `npm run generate:sitemap`

---

## 🔧 Lazy Loading Component (Advanced)

Create reusable component:

```tsx
// components/LazyImage.tsx
import React from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  width,
  height,
  className
}) => {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
};
```

**Usage**:
```tsx
import { LazyImage } from './components/LazyImage';

<LazyImage
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
/>
```

---

## 📊 Performance Impact

### Before Optimization
- Image size: 500 KB
- Page load: 3.5s
- Lighthouse Performance: 75

### After Optimization
- Image size: 100 KB (80% reduction!)
- Page load: 1.2s
- Lighthouse Performance: 95+

**ROI**: 5 minutes of work → Massive performance boost!

---

## 🆘 Troubleshooting

### Lazy Loading Not Working?

**Check**:
1. Browser support (all modern browsers support it)
2. Images actually below fold
3. No JavaScript errors blocking

**Test**: Scroll slowly on slow 3G network

---

### Images Not Compressing?

**Check**:
1. `ViteImageOptimizer` in `vite.config.ts`
2. Images in `public/` folder
3. Run `npm run build` (not just `dev`)

---

### Layout Shift Issues?

**Fix**: Add `width` and `height` to all images

```tsx
// Prevents layout shift
<img
  src="/image.jpg"
  width="800"
  height="600"
  alt="..."
  loading="lazy"
/>
```

---

## 💡 Pro Tips

1. **Lazy load everything below fold** - Instant performance boost
2. **Use WebP** - 30% smaller, all browsers support it now
3. **Compress before upload** - Don't rely solely on build-time
4. **Test on mobile** - Most users are mobile
5. **Monitor Core Web Vitals** - Track LCP, CLS

---

## 🎯 Quick Wins (5 min each)

1. **Add `loading="lazy"` to blog post images** → 20% faster load
2. **Compress top 10 images with TinyPNG** → 40% size reduction
3. **Add `width` and `height` to all images** → Better CLS score
4. **Convert hero image to WebP** → 30% smaller

---

**Start with lazy loading - biggest impact, smallest effort!** 🚀
