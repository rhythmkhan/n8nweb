// Enhanced sitemap generator with separate files for blog, images, and index
import fs from 'fs';

// IMPORTANT: Replace this with your actual domain!
const WEBSITE_URL = 'https://then8nbd.com';

// Blog posts - manually sync from data/blogPosts.ts
const blogPaths = [
    '/n8n-hosting-bangladesh-pricing-specs',
    '/n8n-vps-setup-guide-bangla',
    '/n8n-whatsapp-automation-bd',
    '/facebook-lead-to-sheets-to-crm-n8n',
    '/n8n-google-sheets-automation',
    '/n8n-webhook-bangla',
    '/n8n-error-handling-retry-best-practices',
    '/n8n-vs-zapier-vs-make-bangladesh',
    '/n8n-ecommerce-daraz-shopify',
    '/n8n-security-checklist',
    '/n8n-backup-restore-guide',
    '/n8n-automation-services-bangladesh'
];

const staticPages = [
    '/',
    '/overview',
    '/modules',
    '/course',
    '/courses',
    '/bundles',
    '/certification',
    '/features',
    '/integrations',
    '/enterprise',
    '/security',
    '/about',
    '/careers',
    '/blog',
    '/contact',
    '/faq',
    '/n8n-hosting-bangladesh',
    '/n8n-tutorial-bangla',
    '/privacy',
    '/terms',
    '/refund-policy',
    '/pricing',
    '/n8n-workflow-templates',
    '/help',
    '/n8n-automation-consultation',
    '/n8n-training-dhaka',
    '/n8n-training-chittagong',
    '/n8n-training-sylhet',
    '/community',
    '/status',
    '/book-demo'
];


function generateMainSitemap() {
    const urls = [];
    const today = new Date().toISOString().split('T')[0];

    // Add static pages
    staticPages.forEach((page) => {
        urls.push({
            loc: `${WEBSITE_URL}${page}`,
            lastmod: today,
            changefreq: page === '/' ? 'daily' : 'weekly',
            priority: page === '/' ? '1.0' : '0.8'
        });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
            .map(
                (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
            )
            .join('\n')}
</urlset>`;

    fs.writeFileSync('./public/sitemap_pages.xml', xml);
    return urls.length;
}

function generateBlogSitemap() {
    const today = new Date().toISOString().split('T')[0];
    const urls = blogPaths.map((path) => ({
        loc: `${WEBSITE_URL}${path}`,
        lastmod: today,
        changefreq: 'monthly',
        priority: '0.7'
    }));

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
            .map(
                (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
            )
            .join('\n')}
</urlset>`;

    fs.writeFileSync('./public/sitemap_blog.xml', xml);
    return urls.length;
}

function generateImageSitemap() {
    const images = [
        { loc: `${WEBSITE_URL}/logo.png`, caption: 'The N8N BD Logo' }
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${images
            .map(
                (img) => `  <url>
    <loc>${WEBSITE_URL}/</loc>
    <image:image>
      <image:loc>${img.loc}</image:loc>
      <image:caption>${img.caption}</image:caption>
    </image:image>
  </url>`
            )
            .join('\n')}
</urlset>`;

    fs.writeFileSync('./public/sitemap_images.xml', xml);
    return images.length;
}

function generateSitemapIndex() {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${WEBSITE_URL}/sitemap_pages.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${WEBSITE_URL}/sitemap_blog.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${WEBSITE_URL}/sitemap_images.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
</sitemapindex>`;

    fs.writeFileSync('./public/sitemap.xml', xml);
}

// Generate all sitemaps
console.log('🗺️  Generating sitemaps...\n');

const pagesCount = generateMainSitemap();
console.log(`✅ Pages sitemap: ${pagesCount} URLs`);

const blogCount = generateBlogSitemap();
console.log(`✅ Blog sitemap: ${blogCount} URLs`);

const imagesCount = generateImageSitemap();
console.log(`✅ Images sitemap: ${imagesCount} images`);

generateSitemapIndex();
console.log(`✅ Sitemap index created\n`);

console.log(`📊 Total: ${pagesCount + blogCount} URLs across 3 sitemaps`);
console.log(`🌐 Domain: ${WEBSITE_URL}`);
console.log('\n⚠️  Remember to update WEBSITE_URL in generate-sitemap.js with your actual domain!');
