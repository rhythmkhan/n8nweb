import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Code, Download, Star, Eye, TrendingUp, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

interface Workflow {
    id: string;
    title: string;
    description: string;
    category: string;
    downloads: number;
    rating: number;
    author: string;
    thumbnail: string;
    isPremium: boolean;
}

const WorkflowLibraryPage: React.FC = () => {
    const [workflows] = useState<Workflow[]>([
        {
            id: '1',
            title: 'Auto Email Responder',
            description: 'Automatically respond to emails based on keywords',
            category: 'Email',
            downloads: 1234,
            rating: 4.8,
            author: 'Admin',
            thumbnail: '',
            isPremium: false
        },
        {
            id: '2',
            title: 'Social Media Scheduler',
            description: 'Schedule posts across multiple platforms',
            category: 'Marketing',
            downloads: 856,
            rating: 4.9,
            author: 'Community',
            thumbnail: '',
            isPremium: true
        },
        {
            id: '3',
            title: 'Data Backup Automation',
            description: 'Automatically backup data to cloud storage',
            category: 'Utilities',
            downloads: 2103,
            rating: 4.7,
            author: 'Admin',
            thumbnail: '',
            isPremium: false
        }
    ]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">n8n Workflow Library</h1>
                    <p className="text-xl text-gray-600 mb-6">
                        Browse and download ready-to-use n8n workflows
                    </p>

                    {/* Search */}
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search workflows..."
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                            />
                        </div>
                        <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2">
                            <Filter size={20} />
                            Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Categories */}
                <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
                    {['All', 'Email', 'Marketing', 'Utilities', 'Data Processing', 'Integrations'].map((cat) => (
                        <button
                            key={cat}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${cat === 'All'
                                    ? 'bg-accent-violet text-white'
                                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Workflows Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {workflows.map((workflow, index) => (
                        <motion.div
                            key={workflow.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
                        >
                            {/* Thumbnail */}
                            <div className="h-40 bg-gradient-to-br from-accent-violet to-accent-cyan relative">
                                {workflow.isPremium && (
                                    <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-400 text-yellow-900 rounded-full text-xs font-bold">
                                        PREMIUM
                                    </div>
                                )}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Code className="text-white" size={48} />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{workflow.title}</h3>
                                <p className="text-sm text-gray-600 mb-4">{workflow.description}</p>

                                {/* Meta */}
                                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Download size={14} />
                                        {workflow.downloads}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                        {workflow.rating}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Eye size={14} />
                                        {Math.floor(workflow.downloads * 1.5)}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <Link
                                        to={`/workflow/${workflow.id}`}
                                        className="flex-1 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition text-center text-sm"
                                    >
                                        View Details
                                    </Link>
                                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                                        <Download size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkflowLibraryPage;
