# 📊 Google Analytics Setup Guide

## Step 1: Get Your Measurement ID

1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new property for your website
3. Set up a **GA4 Data Stream** (Web)
4. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`)

---

## Step 2: Add GoogleAnalytics Component to App.tsx

We've already created the component at `components/GoogleAnalytics.tsx`.

**Option A: Simple Integration (Recommended)**

Add to `App.tsx` at the top level:

```tsx
import GoogleAnalytics from './components/GoogleAnalytics';

function App() {
  return (
    <BrowserRouter>
      <GoogleAnalytics measurementId="G-XXXXXXXXXX" />
      {/* Rest of your app */}
    </BrowserRouter>
  );
}
```

**Option B: Index.html Integration**

Add this to `index.html` in the `<head>` section:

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

---

## Step 3: Page View Tracking

The component automatically tracks page views, but you can manually track them:

```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from './components/GoogleAnalytics';

function App() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return (/* ... */);
}
```

---

## Step 4: Event Tracking

Track custom events throughout your app:

```tsx
import { trackEvent } from './components/GoogleAnalytics';

// Button clicks
<button onClick={() => {
  trackEvent('click', 'CTA', 'Start Free Trial');
}}>
  Start Free Trial
</button>

// Form submissions
<form onSubmit={(e) => {
  e.preventDefault();
  trackEvent('submit', 'Form', 'Contact Form');
  // ... handle form
}}>

// Video plays
trackEvent('play', 'Video', 'Tutorial Video 1');

// Downloads
trackEvent('download', 'Resource', 'n8n Template Pack');

// Scroll depth
trackEvent('scroll', 'Engagement', '75% Scroll');
```

---

## Step 5: E-commerce Tracking (Optional)

Track course purchases:

```tsx
// When user buys a course
gtag('event', 'purchase', {
  transaction_id: 'TXN123',
  value: 5000,
  currency: 'BDT',
  items: [{
    item_id: 'COURSE_001',
    item_name: 'n8n Automation Course',
    price: 5000,
    quantity: 1
  }]
});
```

---

## Step 6: Custom Dimensions (Advanced)

Track user type, language, etc:

```tsx
gtag('config', 'G-XXXXXXXXXX', {
  custom_map: {
    'dimension1': 'user_type',
    'dimension2': 'language'
  }
});

gtag('event', 'page_view', {
  'user_type': 'premium',
  'language': 'bn'
});
```

---

## Step 7: Verify Installation

### Test in Real-time

1. Open [Google Analytics Realtime Report](https://analytics.google.com/)
2. Visit your website
3. You should see yourself in "Users by Page Title" within 30 seconds

### Browser Console Test

Open Chrome DevTools Console:

```javascript
// Check if GA loaded
window.gtag

// Manually fire test event
gtag('event', 'test_event', { 'test_param': 'test_value' });
```

### GA Debugger Chrome Extension

Install [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)

---

## Recommended Events to Track

### Engagement Events
```tsx
// Video engagement
trackEvent('video_start', 'Video', 'Course Introduction');
trackEvent('video_progress', 'Video', '25%');
trackEvent('video_complete', 'Video', 'Module 1');

// Scroll depth
trackEvent('scroll_depth', 'Engagement', '50%');
trackEvent('scroll_depth', 'Engagement', '90%');

// Time on page
setTimeout(() => {
  trackEvent('time_on_page', 'Engagement', '2 minutes');
}, 120000);
```

### Conversion Events
```tsx
// Lead generation
trackEvent('generate_lead', 'Conversion', 'Newsletter Signup');
trackEvent('generate_lead', 'Conversion', 'Book Demo');

// Course enrollment
trackEvent('begin_checkout', 'Ecommerce', 'Course Checkout');
trackEvent('add_to_cart', 'Ecommerce', 'n8n Bundle');

// Support
trackEvent('contact', 'Support', 'WhatsApp Click');
trackEvent('contact', 'Support', 'Email Click');
```

### Navigation Events
```tsx
// Menu clicks
trackEvent('menu_click', 'Navigation', 'Courses');

// External links
trackEvent('click', 'Outbound Link', 'n8n Official Docs');

// Downloads
trackEvent('file_download', 'Resource', 'Template Pack');
```

---

## Privacy & GDPR Compliance

### Anonymize IP (Recommended)

```html
<script>
  gtag('config', 'G-XXXXXXXXXX', {
    'anonymize_ip': true
  });
</script>
```

### Cookie Consent

If required in your region:

```tsx
// Only load GA after consent
if (userHasConsented) {
  const script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';
  document.head.appendChild(script);
}
```

---

## Debugging Common Issues

### Events Not Showing

1. Check browser console for errors
2. Verify Measurement ID is correct
3. Wait 24-48 hours for historical reports
4. Use Realtime reports for immediate verification

### Duplicate Page Views

Make sure you're not calling `trackPageView()` multiple times or loading GA in both `index.html` AND React component.

### CORS Errors

GA scripts should always work. If you see CORS errors, check your Content Security Policy in `netlify.toml`.

---

## Useful GA4 Reports

1. **Realtime** → See current visitors
2. **Acquisition** → Traffic sources
3. **Engagement** → Pages and screens
4. **Conversions** → Goal completions
5. **User Attributes** → Demographics

---

## Quick Reference: Event Parameters

```tsx
trackEvent(
  'event_name',       // Action (required)
  'event_category',   // Category (required)
  'event_label',      // Label (optional)
  100                 // Value (optional, numeric)
);
```

**Examples**:
```tsx
trackEvent('click', 'Button', 'CTA - Start Trial');
trackEvent('submit', 'Form', 'Contact Form', 1);
trackEvent('scroll', 'Engagement', '75%');
trackEvent('purchase', 'Ecommerce', 'Course', 5000);
```

---

## Next Steps

1. ✅ Get GA Measurement ID
2. ✅ Add to `App.tsx` or `index.html`
3. ✅ Test in Realtime Reports
4. ✅ Add key event tracking
5. ✅ Set up conversions in GA4
6. ✅ Monitor weekly

**Pro Tip**: Start with basic pageview tracking, then add event tracking incrementally based on your most important user actions.

Good luck! 🎉
