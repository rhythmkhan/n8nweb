import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp, Clock, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface SearchProps {
    placeholder?: string;
}

const AISearch: React.FC<SearchProps> = ({ placeholder = 'Search courses, tutorials, workflows...' }) => {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [showResults, setShowResults] = useState(false);
    const [searching, setSearching] = useState(false);

    // n8n-specific content
    const allContent = [
        { type: 'course', title: 'n8n Fundamentals', url: '/courses/fundamentals', tags: ['beginner', 'automation', 'n8n basics'] },
        { type: 'course', title: 'Advanced n8n API Integration', url: '/courses/api', tags: ['advanced', 'api', 'http request'] },
        { type: 'workflow', title: 'WhatsApp Bot with n8n', url: '/workflows/whatsapp-automation', tags: ['whatsapp', 'automation', 'chatbot'] },
        { type: 'workflow', title: 'Email Marketing Automation', url: '/workflows/email-automation', tags: ['email', 'automation', 'marketing'] },
        { type: 'workflow', title: 'bKash Payment Integration', url: '/workflows/bkash-integration', tags: ['payment', 'bkash', 'bangladesh'] },
        { type: 'blog', title: 'Getting Started with n8n in Bangladesh', url: '/blog/getting-started', tags: ['tutorial', 'beginner', 'bangladesh'] },
        { type: 'blog', title: 'n8n vs Zapier: Which is Better?', url: '/blog/n8n-vs-zapier', tags: ['comparison', 'automation'] },
        { type: 'page', title: 'n8n Workflow Playground', url: '/playground', tags: ['tool', 'practice', 'interactive'] },
        { type: 'page', title: 'API Testing for n8n', url: '/api-playground', tags: ['tool', 'testing', 'api'] },
        { type: 'page', title: 'n8n Code Playground', url: '/code-playground', tags: ['tool', 'javascript', 'function node'] }
    ];

    const handleSearch = (searchQuery: string) => {
        setQuery(searchQuery);
        if (searchQuery.length < 2) {
            setResults([]);
            setShowResults(false);
            return;
        }

        setSearching(true);
        setShowResults(true);

        // Simulate AI-powered search with delay
        setTimeout(() => {
            const lowerQuery = searchQuery.toLowerCase();
            const filtered = allContent.filter(item =>
                item.title.toLowerCase().includes(lowerQuery) ||
                item.tags.some(tag => tag.includes(lowerQuery))
            );

            setResults(filtered);
            setSearching(false);
        }, 300);
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'course': return '📚';
            case 'workflow': return '⚡';
            case 'blog': return '📝';
            case 'page': return '🔧';
            case 'recommendation': return '🤖';
            default: return '📄';
        }
    };

    return (
        <div className="relative">
            {/* Search Input */}
            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Search className="text-gray-400" size={20} />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => query.length >= 2 && setShowResults(true)}
                    placeholder={placeholder}
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                />
                {searching && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <Sparkles className="text-accent-violet animate-pulse" size={20} />
                    </div>
                )}
            </div>

            {/* Search Results */}
            <AnimatePresence>
                {showResults && results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 max-h-96 overflow-y-auto"
                    >
                        {/* Search Insights */}
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 border-b border-purple-200">
                            <div className="flex items-center gap-2 text-accent-violet mb-1">
                                <Sparkles size={16} />
                                <span className="text-sm font-semibold">Smart Search</span>
                            </div>
                            <p className="text-sm text-gray-600">Found {results.length} results. Click for instant navigation.</p>
                        </div>

                        {/* Results */}
                        <div className="divide-y divide-gray-100">
                            {results.map((result, i) => (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => {
                                        navigate(result.url);
                                        setShowResults(false);
                                        setQuery('');
                                    }}
                                    className="p-4 hover:bg-gray-50 cursor-pointer transition"
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="text-2xl">{getIcon(result.type)}</span>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 mb-1">{result.title}</h4>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                                                    {result.type}
                                                </span>
                                                {result.tags && result.tags.slice(0, 2).map((tag: string, j: number) => (
                                                    <span key={j} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Trending Searches */}
                        <div className="bg-gray-50 p-4 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
                                <TrendingUp size={12} />
                                Trending Searches
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['n8n API integration', 'n8n webhooks', 'WhatsApp automation', 'n8n workflows', 'bKash integration'].map((trend, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSearch(trend)}
                                        className="text-xs px-3 py-1 bg-white border border-gray-200 rounded-full hover:border-accent-violet hover:text-accent-violet transition"
                                    >
                                        {trend}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Backdrop */}
            {showResults && (
                <div
                    onClick={() => setShowResults(false)}
                    className="fixed inset-0 z-40"
                />
            )}
        </div>
    );
};

export default AISearch;
