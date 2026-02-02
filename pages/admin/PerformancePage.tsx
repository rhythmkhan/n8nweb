import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, Trash2, Image, Database, RefreshCw } from 'lucide-react';
import AdminAuthGuard from '../../components/AdminAuthGuard';

const PerformancePage: React.FC = () => {
    const cacheStats = {
        size: '45.2 MB',
        items: 1234,
        hitRate: '87%'
    };

    return (
        <AdminAuthGuard requiredRole="admin">
            <div className="min-h-screen bg-gray-50">
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                <ArrowLeft size={24} />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Performance Tools</h1>
                                <p className="mt-1 text-sm text-gray-500">Optimize your site speed</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                    {/* Cache Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Cache Size</h3>
                            <p className="text-3xl font-bold text-gray-900">{cacheStats.size}</p>
                        </div>
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Cached Items</h3>
                            <p className="text-3xl font-bold text-gray-900">{cacheStats.items}</p>
                        </div>
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Hit Rate</h3>
                            <p className="text-3xl font-bold text-green-600">{cacheStats.hitRate}</p>
                        </div>
                    </div>

                    {/* Cache Management */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <RefreshCw size={20} />
                            Cache Management
                        </h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                                <div className="flex items-center gap-3">
                                    <Trash2 size={20} className="text-red-600" />
                                    <span className="font-medium text-gray-900">Clear All Cache</span>
                                </div>
                                <span className="text-sm text-gray-500">Last cleared: 2 hours ago</span>
                            </button>
                            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                                <div className="flex items-center gap-3">
                                    <RefreshCw size={20} className="text-blue-600" />
                                    <span className="font-medium text-gray-900">Rebuild Cache</span>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Image Optimization */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Image size={20} />
                            Image Optimization
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Compress and optimize all images to improve load times
                        </p>
                        <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90">
                            Optimize All Images
                        </button>
                    </div>

                    {/* Database Optimization */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Database size={20} />
                            Database Optimization
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Clean up and optimize database tables
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                                Clean Unused Data
                            </button>
                            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                                Optimize Tables
                            </button>
                        </div>
                    </div>

                    {/* Performance Settings */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Zap size={20} />
                            Performance Settings
                        </h2>
                        <div className="space-y-3">
                            <label className="flex items-center justify-between">
                                <span className="text-gray-700">Enable lazy loading for images</span>
                                <input type="checkbox" className="rounded" defaultChecked />
                            </label>
                            <label className="flex items-center justify-between">
                                <span className="text-gray-700">Minify CSS/JS</span>
                                <input type="checkbox" className="rounded" defaultChecked />
                            </label>
                            <label className="flex items-center justify-between">
                                <span className="text-gray-700">Enable Gzip compression</span>
                                <input type="checkbox" className="rounded" defaultChecked />
                            </label>
                            <label className="flex items-center justify-between">
                                <span className="text-gray-700">Preload critical resources</span>
                                <input type="checkbox" className="rounded" />
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default PerformancePage;
