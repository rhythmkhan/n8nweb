import React, { useState } from 'react';
import { ShoppingCart, Star, Download, DollarSign, TrendingUp, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const MarketplacePage: React.FC = () => {
    const [category, setCategory] = useState('all');

    const workflows = [
        {
            id: 1,
            title: 'Email Marketing Automation',
            description: 'Complete email drip campaign with analytics',
            price: 499,
            rating: 4.9,
            downloads: 1234,
            author: 'Karim Ahmed',
            category: 'marketing',
            image: '📧'
        },
        {
            id: 2,
            title: 'WhatsApp Business Bot',
            description: 'Auto-respond to customer queries 24/7',
            price: 799,
            rating: 5.0,
            downloads: 987,
            author: 'Nadia Islam',
            category: 'automation',
            image: '💬'
        },
        {
            id: 3,
            title: 'Social Media Scheduler',
            description: 'Post to Facebook, Instagram, Twitter automatically',
            price: 599,
            rating: 4.8,
            downloads: 1567,
            author: 'Rifa Hassan',
            category: 'social',
            image: '📱'
        },
        {
            id: 4,
            title: 'E-commerce Order Manager',
            description: 'Sync orders from Shopify to Google Sheets',
            price: 399,
            rating: 4.7,
            downloads: 892,
            author: 'Arif Khan',
            category: 'ecommerce',
            image: '🛒'
        }
    ];

    const categories = [
        { id: 'all', name: 'All Workflows', count: workflows.length },
        { id: 'marketing', name: 'Marketing', count: 1 },
        { id: 'automation', name: 'Automation', count: 1 },
        { id: 'social', name: 'Social Media', count: 1 },
        { id: 'ecommerce', name: 'E-commerce', count: 1 }
    ];

    const filtered = category === 'all' ? workflows : workflows.filter(w => w.category === category);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Workflow Marketplace</h1>
                    <p className="text-xl opacity-90 mb-8">Buy and sell n8n workflows. Save time, earn money.</p>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-white text-accent-violet rounded-lg hover:bg-opacity-90 transition font-medium">
                            Browse Workflows
                        </button>
                        <button className="px-6 py-3 bg-white/20 backdrop-blur text-white rounded-lg hover:bg-white/30 transition font-medium">
                            Become a Seller
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Total Workflows', value: '1,234', icon: ShoppingCart },
                        { label: 'Total Downloads', value: '45.6K', icon: Download },
                        { label: 'Avg Rating', value: '4.8★', icon: Star },
                        { label: 'Active Sellers', value: '487', icon: TrendingUp }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6 text-center"
                        >
                            <stat.icon className="mx-auto text-accent-violet mb-2" size={32} />
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="flex gap-8">
                    {/* Sidebar */}
                    <div className="w-64 flex-shrink-0">
                        <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Filter size={16} />
                                Categories
                            </h3>
                            <div className="space-y-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setCategory(cat.id)}
                                        className={`w-full text-left px-3 py-2 rounded-lg transition ${category === cat.id
                                                ? 'bg-accent-violet text-white'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">{cat.name}</span>
                                            <span className="text-xs opacity-75">{cat.count}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Workflows Grid */}
                    <div className="flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((workflow, i) => (
                                <motion.div
                                    key={workflow.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition group"
                                >
                                    <div className="h-40 bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center text-6xl">
                                        {workflow.image}
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-bold text-gray-900 mb-2 group-hover:text-accent-violet transition">
                                            {workflow.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-4">{workflow.description}</p>

                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-1 text-yellow-500">
                                                <Star size={16} className="fill-yellow-500" />
                                                <span className="text-sm font-medium text-gray-900">{workflow.rating}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-gray-500">
                                                <Download size={14} />
                                                <span className="text-xs">{workflow.downloads.toLocaleString()}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                            <div>
                                                <p className="text-xs text-gray-500">By {workflow.author}</p>
                                                <p className="text-2xl font-bold text-gray-900">৳{workflow.price}</p>
                                            </div>
                                            <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition flex items-center gap-2">
                                                <ShoppingCart size={16} />
                                                Buy
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketplacePage;
