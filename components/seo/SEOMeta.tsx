import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOMetaProps {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: 'website' | 'article';
    twitterCard?: 'summary' | 'summary_large_image';
    keywords?: string;
    author?: string;
    publishedTime?: string;
    modifiedTime?: string;
    twitterSite?: string; // e.g., '@n8nbd'
    twitterCreator?: string; // e.g., '@yourhandle'
}

export const SEOMeta: React.FC<SEOMetaProps> = ({
    title = 'The N8N BD - n8n Automation Training, Hosting & Templates for Bangladesh',
    description = 'Learn n8n workflow automation in Bangla. Get step-by-step courses, ready-to-use templates, managed hosting, and consultation services designed for Bangladesh teams.',
    image = 'https://yourwebsite.com/logo.png',
    url,
    type = 'website',
    twitterCard = 'summary_large_image',
    keywords = 'n8n Bangladesh, n8n Bangla tutorial, workflow automation, n8n hosting BD',
    author = 'The N8N BD',
    publishedTime,
    modifiedTime
}) => {
    const location = useLocation();
    const currentUrl = url || `https://yourwebsite.com${location.pathname}`;

    useEffect(() => {
        // Update document title
        document.title = title;

        // Helper to update or create meta tag
        const setMeta = (name: string, content: string, property = false) => {
            const attr = property ? 'property' : 'name';
            let element = document.querySelector(`meta[${attr}="${name}"]`);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attr, name);
                document.head.appendChild(element);
            }
            element.setAttribute('content', content);
        };

        // Primary Meta Tags
        setMeta('description', description);
        setMeta('keywords', keywords);
        setMeta('author', author);

        // Open Graph
        setMeta('og:type', type, true);
        setMeta('og:url', currentUrl, true);
        setMeta('og:title', title, true);
        setMeta('og:description', description, true);
        setMeta('og:image', image, true);
        if (image) {
            setMeta('og:image:width', '1200', true);
            setMeta('og:image:height', '630', true);
        }
        setMeta('og:site_name', 'The N8N BD', true);
        setMeta('og:locale', 'en_BD', true);

        if (publishedTime) setMeta('article:published_time', publishedTime, true);
        if (modifiedTime) setMeta('article:modified_time', modifiedTime, true);

        // Twitter
        setMeta('twitter:card', twitterCard, true);
        setMeta('twitter:url', currentUrl, true);
        setMeta('twitter:title', title, true);
        setMeta('twitter:description', description, true);
        setMeta('twitter:image', image, true);

        // Canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', currentUrl);
    }, [title, description, image, currentUrl, type, twitterCard, keywords, author, publishedTime, modifiedTime, location.pathname]);

    return null;
};

export default SEOMeta;
