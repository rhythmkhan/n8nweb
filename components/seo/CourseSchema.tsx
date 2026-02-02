import React from 'react';

interface CourseSchemaProps {
    name: string;
    description: string;
    provider?: string;
    url?: string;
    price?: string;
    priceCurrency?: string;
    courseMode?: 'online' | 'onsite' | 'blended';
    duration?: string;
    inLanguage?: string[];
}

export const CourseSchema: React.FC<CourseSchemaProps> = ({
    name,
    description,
    provider = 'The N8N BD',
    url = 'https://yourwebsite.com/course',
    price,
    priceCurrency = 'BDT',
    courseMode = 'online',
    duration = 'P6W', // 6 weeks in ISO 8601 format
    inLanguage = ['en', 'bn']
}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name,
        description,
        provider: {
            '@type': 'Organization',
            name: provider,
            url: 'https://yourwebsite.com'
        },
        url,
        ...(price && {
            offers: {
                '@type': 'Offer',
                price,
                priceCurrency,
                availability: 'https://schema.org/InStock'
            }
        }),
        hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: courseMode === 'online' ? 'Online' : courseMode === 'onsite' ? 'Onsite' : 'Blended',
            duration,
            inLanguage
        },
        educationalCredentialAwarded: 'n8n Automation Certification'
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export default CourseSchema;
