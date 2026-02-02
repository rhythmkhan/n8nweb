import React, { useEffect } from 'react';

interface GoogleAnalyticsProps {
    measurementId: string; // e.g., 'G-XXXXXXXXXX'
}

export const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ measurementId }) => {
    useEffect(() => {
        // Only load in production
        if (import.meta.env.MODE !== 'production') return;

        // Load GA script
        const script1 = document.createElement('script');
        script1.async = true;
        script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script1);

        // Initialize GA
        const script2 = document.createElement('script');
        script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${measurementId}', {
        page_path: window.location.pathname,
      });
    `;
        document.head.appendChild(script2);

        return () => {
            // Cleanup
            document.head.removeChild(script1);
            document.head.removeChild(script2);
        };
    }, [measurementId]);

    return null;
};

// Track page views
export const trackPageView = (url: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('config', 'G-XXXXXXXXXX', {
            page_path: url,
        });
    }
};

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    }
};

export default GoogleAnalytics;
