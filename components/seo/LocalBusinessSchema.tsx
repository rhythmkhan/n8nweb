import React from 'react';

interface LocalBusinessSchemaProps {
    name?: string;
    description?: string;
    telephone?: string;
    email?: string;
    address?: {
        city?: string;
        region?: string;
        country?: string;
    };
    areaServed?: string;
    priceRange?: string;
    url?: string;
}

export const LocalBusinessSchema: React.FC<LocalBusinessSchemaProps> = ({
    name = 'The N8N BD',
    description = 'n8n workflow automation training and services for Bangladesh',
    telephone = '+880-XXX-XXXX',
    email = 'contact@yourwebsite.com',
    address = {
        city: 'Dhaka',
        region: 'Dhaka Division',
        country: 'BD'
    },
    areaServed = 'Bangladesh',
    priceRange = 'BDT',
    url = 'https://yourwebsite.com'
}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': url,
        name,
        description,
        url,
        telephone,
        email,
        address: {
            '@type': 'PostalAddress',
            addressLocality: address.city,
            addressRegion: address.region,
            addressCountry: address.country
        },
        areaServed: {
            '@type': 'Place',
            name: areaServed
        },
        priceRange,
        inLanguage: ['en', 'bn'],
        currenciesAccepted: 'BDT,USD',
        paymentAccepted: 'Cash, Credit Card, Bank Transfer, bKash, Nagad'
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export default LocalBusinessSchema;
