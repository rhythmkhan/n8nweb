import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Eye, Clock, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import AdminAuthGuard from '../../components/AdminAuthGuard';

const AnalyticsPage: React.FC = () => {
    const stats = [
        { label: 'Total Visits', value: '12,543', change: '+12%', icon: Eye, color: 'text-blue-600' },
        { label: 'Unique Visitors', value: '8,234', change: '+8%', icon: Users, color: 'text-green-600' },
        { label: 'Avg Visit Duration', value: '3m 24s', change: '+5%', icon: Clock, color: 'text-purple-600' },
        { label: 'Bounce Rate', value: '42%', change: '-3%', icon: TrendingUp, color: 'text-orange-600' }
    ];

    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                <ArrowLeft size={24} />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
                                <p className="mt-1 text-sm text-gray-500">Site performance overview</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl border border-gray-200 p-6"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <stat.icon className={stat.color} size={24} />
                                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                                </div>
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Placeholder */}
                    <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                        <BarChart3 className="mx-auto text-gray-400 mb-4" size={64} />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
                        <p className="text-gray-500 mb-6">
                            Integrate with Google Analytics or Plausible for detailed analytics
                        </p>
                        <div className="max-w-md mx-auto bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-sm text-blue-800">
                                Configure your Google Analytics ID in <Link to="/admin/settings" className="font-semibold underline">Site Settings</Link> to enable tracking.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default AnalyticsPage;
