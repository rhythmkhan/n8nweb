import React from 'react';

interface VideoSchemaProps {
    name: string;
    description: string;
    thumbnailUrl: string;
    uploadDate: string;
    contentUrl: string;
    embedUrl?: string;
    duration?: string; // ISO 8601 format, e.g., "PT1M30S"
}

export const VideoSchema: React.FC<VideoSchemaProps> = ({
    name,
    description,
    thumbnailUrl,
    uploadDate,
    contentUrl,
    embedUrl,
    duration
}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name,
        description,
        thumbnailUrl,
        uploadDate,
        contentUrl,
        ...(embedUrl && { embedUrl }),
        ...(duration && { duration })
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export default VideoSchema;
