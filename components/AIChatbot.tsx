import React, { useState } from 'react';
import { Search, HelpCircle, Book, MessageCircle, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HelpCenter: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = [
        {
            id: 'getting-started',
            title: 'Getting Started with n8n',
            icon: '🚀',
            articles: [
                { title: 'What is n8n?', content: 'n8n is a free and open workflow automation tool. It helps you connect apps and automate tasks without code. Perfect for Bangladesh businesses!' },
                { title: 'Creating Your First n8n Workflow', content: 'To create a workflow: 1. Click the + button 2. Add a trigger node (like Webhook) 3. Connect action nodes (like Send Email) 4. Test and activate!' },
                { title: 'Understanding n8n Nodes', content: 'Nodes are the building blocks of n8n workflows. Each node performs a specific action: triggers (start), actions (do something), and outputs (results).' }
            ]
        },
        {
            id: 'workflows',
            title: 'n8n Workflows',
            icon: '⚡',
            articles: [
                { title: 'Building n8n Automations', content: 'Learn how to automate: WhatsApp messages, Email campaigns, Social media posts, Data sync, and more using n8n!' },
                { title: 'n8n Workflow Templates', content: 'Browse our library of 100+ pre-built n8n workflow templates for common automations like form submissions, lead generation, and customer support.' },
                { title: 'Testing n8n Workflows', content: 'Always test your n8n workflows before activating them. Use the "Execute Workflow" button to see results in real-time.' }
            ]
        },
        {
            id: 'integrations',
            title: 'n8n Integrations',
            icon: '🔌',
            articles: [
                { title: 'Available n8n Integrations', content: 'n8n supports 400+ integrations including: Google Sheets, Slack, WhatsApp, Facebook, Instagram, bKash, Nagad, MySQL, MongoDB, and more!' },
                { title: 'n8n API Integration Guide', content: 'Connect to any API using n8n HTTP Request node. Perfect for integrating with Bangladesh payment gateways like SSLCommerz, bKash, and Nagad.' },
                { title: 'n8n Webhook Setup', content: 'Set up n8n webhooks to trigger workflows automatically from forms, payments, or external services. Get instant notifications!' }
            ]
        },
        {
            id: 'troubleshooting',
            title: 'n8n Troubleshooting',
            icon: '🔧',
            articles: [
                { title: 'Common n8n Errors', content: 'Solutions to common n8n errors: Connection timeouts, Authentication failures, Node execution errors, and Workflow not triggering issues.' },
                { title: 'n8n Authentication Issues', content: 'Fix n8n authentication problems with Google, Facebook, and other services. Learn about OAuth, API keys, and credentials management.' },
                { title: 'n8n Performance Tips', content: 'Optimize your n8n workflows: Use batching, limit parallel executions, add error handling, and use queue mode for heavy workloads.' }
            ]
        }
    ];


    const allArticles = categories.flatMap(cat =>
        cat.articles.map(article => ({ ...article, category: cat.title }))
    );

    const filteredArticles = searchQuery
        ? allArticles.filter(article =>
            article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.content.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : [];

    const selectedCategoryData = categories.find(c => c.id === selectedCategory);

    return (
        <>
            {/* Help Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-accent-violet to-accent-cyan text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition z-50"
                >
                    <HelpCircle size={28} />
                </motion.button>
            )}

            {/* Help Center Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        className="fixed bottom-6 right-6 bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 w-96"
                        style={{ height: '600px' }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white p-4 rounded-t-2xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <Book size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold">Help Center</h3>
                                    <p className="text-xs text-white/80">Find answers instantly</p>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    setSelectedCategory(null);
                                    setSearchQuery('');
                                }}
                                className="p-1 hover:bg-white/20 rounded transition"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Search */}
                        <div className="p-4 border-b border-gray-200">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search help articles..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="overflow-y-auto" style={{ height: 'calc(600px - 160px)' }}>
                            {searchQuery && filteredArticles.length > 0 ? (
                                <div className="p-4">
                                    <p className="text-sm text-gray-500 mb-3">{filteredArticles.length} results found</p>
                                    <div className="space-y-2">
                                        {filteredArticles.map((article, i) => (
                                            <div key={i} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                                                <h4 className="font-medium text-gray-900 text-sm mb-1">{article.title}</h4>
                                                <p className="text-xs text-gray-600 line-clamp-2">{article.content}</p>
                                                <p className="text-xs text-accent-violet mt-1">{article.category}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : searchQuery ? (
                                <div className="p-8 text-center text-gray-500">
                                    <p>No results found</p>
                                </div>
                            ) : selectedCategory ? (
                                <div className="p-4">
                                    <button
                                        onClick={() => setSelectedCategory(null)}
                                        className="text-sm text-accent-violet mb-4 hover:underline"
                                    >
                                        ← Back to categories
                                    </button>
                                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <span className="text-2xl">{selectedCategoryData?.icon}</span>
                                        {selectedCategoryData?.title}
                                    </h3>
                                    <div className="space-y-2">
                                        {selectedCategoryData?.articles.map((article, i) => (
                                            <div key={i} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                                                <h4 className="font-medium text-gray-900 text-sm mb-1">{article.title}</h4>
                                                <p className="text-xs text-gray-600 line-clamp-2">{article.content}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-3">Browse by Category</h3>
                                    <div className="space-y-2">
                                        {categories.map((category) => (
                                            <button
                                                key={category.id}
                                                onClick={() => setSelectedCategory(category.id)}
                                                className="w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-left flex items-center justify-between"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl">{category.icon}</span>
                                                    <div>
                                                        <p className="font-medium text-gray-900">{category.title}</p>
                                                        <p className="text-xs text-gray-500">{category.articles.length} articles</p>
                                                    </div>
                                                </div>
                                                <ChevronRight size={16} className="text-gray-400" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                            <p className="text-xs text-gray-600 text-center">
                                Can't find what you're looking for?{' '}
                                <a href="/community" className="text-accent-violet hover:underline">
                                    Ask the community
                                </a>
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default HelpCenter;
