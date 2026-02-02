import React from 'react';

interface ArticleSchemaProps {
    headline: string;
    description: string;
    image?: string;
    datePublished?: string;
    dateModified?: string;
    authorName?: string;
    url: string;
}

export const ArticleSchema: React.FC<ArticleSchemaProps> = ({
    headline,
    description,
    image = 'https://yourwebsite.com/logo.png',
    datePublished = new Date().toISOString(),
    dateModified = new Date().toISOString(),
    authorName = 'The N8N BD',
    url
}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        image,
        author: {
            '@type': 'Organization',
            name: authorName
        },
        publisher: {
            '@type': 'Organization',
            name: 'The N8N BD',
            logo: {
                '@type': 'ImageObject',
                url: 'https://yourwebsite.com/logo.png'
            }
        },
        datePublished,
        dateModified,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export default ArticleSchema;
