import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

interface TableOfContentsProps {
    contentSelector?: string; // CSS selector for content area
    className?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
    contentSelector = 'main',
    className = ''
}) => {
    const [items, setItems] = useState<TOCItem[]>([]);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        const content = document.querySelector(contentSelector);
        if (!content) return;

        const headings = content.querySelectorAll('h2, h3');
        const tocItems: TOCItem[] = [];

        headings.forEach((heading, index) => {
            const id = heading.id || `toc-${index}`;
            if (!heading.id) {
                heading.id = id;
            }

            tocItems.push({
                id,
                text: heading.textContent || '',
                level: parseInt(heading.tagName[1])
            });
        });

        setItems(tocItems);

        // Intersection Observer for active section
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-20% 0% -35% 0%' }
        );

        headings.forEach((heading) => observer.observe(heading));

        return () => observer.disconnect();
    }, [contentSelector]);

    if (items.length === 0) return null;

    return (
        <nav
            className={`toc-container ${className}`}
            style={{
                position: 'sticky',
                top: '100px',
                padding: '20px',
                background: '#f9fafb',
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
                maxHeight: '80vh',
                overflowY: 'auto'
            }}
            aria-label="Table of Contents"
        >
            <h3 style={{
                fontSize: '18px',
                fontWeight: 600,
                marginBottom: '16px',
                color: '#111827'
            }}>
                Table of Contents
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {items.map((item) => (
                    <li
                        key={item.id}
                        style={{
                            marginLeft: item.level === 3 ? '16px' : '0',
                            marginBottom: '8px'
                        }}
                    >
                        <a
                            href={`#${item.id}`}
                            style={{
                                display: 'block',
                                padding: '6px 12px',
                                fontSize: '14px',
                                color: activeId === item.id ? '#6A46FF' : '#6b7280',
                                fontWeight: activeId === item.id ? 600 : 400,
                                textDecoration: 'none',
                                borderLeft: activeId === item.id ? '3px solid #6A46FF' : '3px solid transparent',
                                transition: 'all 0.2s',
                                borderRadius: '4px'
                            }}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(item.id)?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }}
                        >
                            {item.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default TableOfContents;
