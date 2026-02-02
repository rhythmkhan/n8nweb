# 🎨 Open Graph (OG) Image Guide

## Why OG Images Matter

When someone shares your link on Facebook, LinkedIn, Twitter, or WhatsApp, the OG image is the first thing people see. A compelling image can **3x your click-through rate**.

---

## OG Image Specifications

### Dimensions & Format
- **Size**: 1200 x 630 pixels (1.91:1 ratio)
- **Format**: .jpg or .png
- **Max file size**: 8 MB (aim for < 300 KB)
- **Min size**: 600 x 314 pixels

### Safe Zones
- **Title-safe zone**: Keep important content 80px from edges
- **Mobile preview**: Focus content in center 1000x600px

---

## Quick Creation Methods

### Option 1: Canva (Easy, No Design Skills)

1. **Sign up** at [canva.com](https://canva.com) (free)
2. **Search** "Facebook Post" or use custom 1200 x 630px
3. **Choose template** or start blank
4. **Add elements**:
   - Your logo (top-left or center)
   - Title/headline (large, bold font 60-80px)
   - Subtitle (optional, 30-40px)
   - Background (brand colors or relevant image)
   - Icon/emoji for visual interest
5. **Download** as PNG
6. **Optimize** at [tinypng.com](https://tinypng.com)

**Time**: 5-10 minutes per image

---

### Option 2: Figma (Professional, Reusable Template)

1. **Create frame**: 1200 x 630px
2. **Design template** with placeholders:
   ```
   [Logo - top-left]
   [Main Headline - center, 72px bold]
   [Subtitle - below headline, 36px]
   [Background: gradient or image]
   [Brand element: pattern/icon - bottom-right]
   ```
3. **Duplicate frame** for each blog post
4. **Replace text** for each variant
5. **Export** as PNG (2x resolution)

**Template Examples**:
- [Figma OG Templates](https://www.figma.com/community/search?model_type=files&q=og%20image)

---

### Option 3: Automated Generation (Advanced)

Use **OG Image API** services:

#### a) Vercel OG Image Generation

```tsx
// pages/api/og-image.tsx
import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

export default function handler(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title');

  return new ImageResponse(
    (
      <div style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        backgroundColor: '#6A46FF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
      }}>
        <h1 style={{ fontSize: '80px', color: 'white' }}>
          {title}
        </h1>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

Usage: `/api/og-image?title=My+Blog+Post`

#### b) Cloudinary Dynamic Images

```html
<meta property="og:image" content="https://res.cloudinary.com/YOUR_CLOUD/image/upload/l_text:Arial_72_bold:My%20Title/og-template.png" />
```

---

## Design Best Practices

### ✅ Do's

1. **Use high contrast** - Text must be easily readable
2. **Include your logo** - Brand recognition
3. **Keep text minimal** - 5-10 words max
4. **Use large fonts** - 60px+ for headlines
5. **Test on mobile** - Most shares happen on mobile
6. **Add subtle branding** - Colors, patterns, icons
7. **Include faces** - If relevant (increases engagement 38%)

### ❌ Don'ts

1. **Don't use small text** - Won't be readable in previews
2. **Don't clutter** - Keep it simple and focused
3. **Don't use copyrighted images** - Use free stock photos
4. **Don't forget safe zones** - Content gets cropped
5. **Don't use low-res images** - Looks unprofessional

---

## Template Ideas for Your n8n Blog

### Template 1: Bold Title with Icon

```
┌───────────────────────────────────────┐
│  [N8N BD Logo]           [Icon]       │
│                                       │
│         How to Automate               │
│         WhatsApp with n8n             │
│                                       │
│   [Gradient Background: Purple-Blue] │
└───────────────────────────────────────┘
```

**Colors**: #6A46FF → #2CB8E8 gradient

---

### Template 2: Split Screen

```
┌──────────────────┬────────────────────┐
│                  │                    │
│   [Screenshot/   │  Blog Post Title   │
│    Diagram]      │                    │
│                  │  Short subtitle    │
│                  │                    │
│                  │  [Logo bottom]     │
└──────────────────┴────────────────────┘
```

---

### Template 3: Clean Minimalist

```
┌───────────────────────────────────────┐
│ [Logo]                                │
│                                       │
│                                       │
│    Large Bold Title Here              │
│    Centered                           │
│                                       │
│                                       │
│                          [Small icon] │
└───────────────────────────────────────┘
```

**Background**: Solid color or subtle gradient

---

## Free Stock Photos

- [Unsplash](https://unsplash.com) - High-quality, free
- [Pexels](https://pexels.com) - Great variety
- [Pixabay](https://pixabay.com) - Illustrations too

**Search terms**: `automation`, `technology`, `workflow`, `productivity`, `business`

---

## Tools & Resources

### Design Tools

1. **Canva** - [canva.com](https://canva.com) (easiest)
2. **Figma** - [figma.com](https://figma.com) (professional)
3. **Photoshop** - If you have it
4. **Affinity Designer** - One-time purchase alternative

### Automation Tools

1. **Cloudinary** - Dynamic text overlay
2. **Vercel OG** - `@vercel/og` package
3. **Bannerbear** - API for OG images
4. **Placid** - Template-based automation

### Testing Tools

1. **Facebook Sharing Debugger**: [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/)
2. **Twitter Card Validator**: [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator)
3. **LinkedIn Post Inspector **: [linkedin.com/post-inspector](https://www.linkedin.com/post-inspector/)
4. **Social Share Preview**: [socialsharepreview.com](https://socialsharepreview.com)

---

## Quick 5-Minute Workflow (Canva)

1. Go to Canva → "Facebook Post" (1200x630)
2. Add solid color background (#6A46FF)
3. Add your blog title (Montserrat Bold, 72px, white)
4. Add logo (top-left, 120px width)
5. Add simple icon/emoji relevant to topic
6. Download PNG
7. Compress at tinypng.com
8. Upload to `/public/og-images/`

**Done!** 🎉

---

##Image Naming Convention

```
og-{blog-slug}.png

Examples:
og-n8n-whatsapp-automation.png
og-google-sheets-integration.png
og-workflow-best-practices.png
```

---

## Implementation in Your Code

### Update SEOMeta Component

```tsx
<SEOMeta
  title="How to Automate WhatsApp with n8n"
  description="..."
  image="/og-images/og-n8n-whatsapp-automation.png"
  url="https://yourwebsite.com/blog/n8n-whatsapp"
/>
```

### Fallback Image

Create a default OG image for pages without custom images:

`/public/og-images/og-default.png`

---

## Batch Generation Script (Optional)

If you have many blog posts, automate OG image generation:

```javascript
// generate-og-images.js
const puppeteer = require('puppeteer');

const posts = [
  { title: 'WhatsApp Automation', slug: 'whatsapp' },
  // ... more posts
];

async function generateOGImage(title, slug) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1200, height: 630 });
  
  await page.setContent(`
    <div style="width: 1200px; height: 630px; background: linear-gradient(135deg, #6A46FF, #2CB8E8); display: flex; align-items: center; justify-content: center; padding: 60px;">
      <h1 style="color: white; font-size: 72px; font-family: Arial; font-weight: bold; text-align: center;">
        ${title}
      </h1>
    </div>
  `);
  
  await page.screenshot({ path: `public/og-images/og-${slug}.png` });
  await browser.close();
}

// Run for all posts
posts.forEach(post => generateOGImage(post.title, post.slug));
```

Run: `node generate-og-images.js`

---

## Pro Tips

1. **Create 3 templates** - Rotate for variety
2. **A/B test** - Try different designs, see what performs
3. **Include numbers** - "5 Ways to..." images get 15% more clicks
4. **Use emojis** - Makes titles more eye-catching
5. **Test on all platforms** - Check previews on FB, Twitter, LinkedIn
6. **Update old posts** - Add OG images to existing content
7. **Brand consistency** - Use same fonts/colors across all images

---

## Recommended Fonts

**Free & web-safe**:
- **Montserrat** - Modern, bold
- **Inter** - Clean, professional
- **Poppins** - Friendly, rounded
- **Roboto** - Classic, readable

Download: [Google Fonts](https://fonts.google.com)

---

## Quick Checklist

Before publishing:

- [ ] Image is 1200 x 630 pixels
- [ ] File size < 300 KB
- [ ] Text is readable at small sizes
- [ ] Logo included
- [ ] No spelling errors in title
- [ ] Tested on Facebook Sharing Debugger
- [ ] File named correctly (`og-{slug}.png`)
- [ ] Uploaded to `/public/og-images/`
- [ ] Meta tag updated in SEOMeta

---

## Need Inspiration?

Check out great OG images:
- [Vercel Blog](https://vercel.com/blog)
- [Stripe Blog](https://stripe.com/blog)
- [Shopify Blog](https://shopify.com/blog)
- [GitHub Blog](https://github.blog)

---

**Start simple, iterate, and improve!** Your first OG image doesn't need to be perfect. Create one in Canva in 5 minutes and ship it. You can always improve later. 🚀
