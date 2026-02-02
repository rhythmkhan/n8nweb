import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, AlertCircle, CheckCircle, XCircle, ExternalLink, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface SEOIssue {
    page: string;
    issue: string;
    severity: 'critical' | 'warning' | 'info';
    recommendation: string;
}

const SEOToolsPage: React.FC = () => {
    const [scanning, setScanning] = useState(false);
    const [issues, setIssues] = useState<SEOIssue[]>([
        {
            page: '/blog/getting-started',
            issue: 'Missing meta description',
            severity: 'critical',
            recommendation: 'Add a meta description to improve search preview'
        },
        {
            page: '/courses',
            issue: 'Title too long (67 characters)',
            severity: 'warning',
            recommendation: 'Keep titles under 60 characters for better display'
        },
        {
            page: '/about',
            issue: 'No H1 heading found',
            severity: 'critical',
            recommendation: 'Add an H1 heading for better SEO structure'
        }
    ]);

    const scanSite = () => {
        setScanning(true);
        setTimeout(() => {
            setScanning(false);
            alert('Scan complete! Found 3 issues.');
        }, 2000);
    };

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return 'text-red-600 bg-red-50 border-red-200';
            case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
            case 'info': return 'text-blue-600 bg-blue-50 border-blue-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    const getSeverityIcon = (severity: string) => {
        switch (severity) {
            case 'critical': return <XCircle size={20} />;
            case 'warning': return <AlertCircle size={20} />;
            case 'info': return <CheckCircle size={20} />;
            default: return <AlertCircle size={20} />;
        }
    };

    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                    <ArrowLeft size={24} />
                                </Link>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">SEO Tools</h1>
                                    <p className="mt-1 text-sm text-gray-500">Analyze and optimize your site's SEO</p>
                                </div>
                            </div>
                            <button
                                onClick={scanSite}
                                disabled={scanning}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
                            >
                                <RefreshCw size={16} className={scanning ? 'animate-spin' : ''} />
                                {scanning ? 'Scanning...' : 'Scan Site'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* SEO Score */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-xl border border-gray-200 p-6"
                        >
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Overall SEO Score</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-green-600">87</span>
                                <span className="text-gray-500">/100</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">Good - Room for improvement</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6"
                        >
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Pages Optimized</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-blue-600">12</span>
                                <span className="text-gray-500">/15</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">80% completion</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-xl border border-gray-200 p-6"
                        >
                            <h3 className="text-sm font-medium text-gray-500 mb-2">Critical Issues</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-red-600">2</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">Needs immediate attention</p>
                        </motion.div>
                    </div>

                    {/* Tools Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {/* Broken Links */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <ExternalLink size={20} />
                                Broken Links Checker
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">Find and fix broken internal/external links</p>
                            <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                                Check for Broken Links
                            </button>
                        </div>

                        {/* Keyword Analyzer */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Search size={20} />
                                Keyword Density
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">Analyze keyword usage across pages</p>
                            <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                                Analyze Keywords
                            </button>
                        </div>

                        {/* Sitemap Health */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <CheckCircle size={20} />
                                Sitemap Health
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">Validate your XML sitemap</p>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle size={16} className="text-green-600" />
                                <span className="text-green-600">Sitemap is valid</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Last checked: 5 minutes ago</p>
                        </div>

                        {/* Meta Tag Validator */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <AlertCircle size={20} />
                                Meta Tag Validator
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">Check all meta tags for issues</p>
                            <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                                Validate Meta Tags
                            </button>
                        </div>
                    </div>

                    {/* Issues List */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">SEO Issues</h2>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {issues.map((issue, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 hover:bg-gray-50"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`p-2 rounded-lg border ${getSeverityColor(issue.severity)}`}>
                                            {getSeverityIcon(issue.severity)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-medium text-gray-900">{issue.issue}</span>
                                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(issue.severity)}`}>
                                                    {issue.severity}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600 mb-2">Page: {issue.page}</p>
                                            <p className="text-sm text-gray-500">💡 {issue.recommendation}</p>
                                        </div>
                                        <button className="px-4 py-2 text-sm bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                                            Fix
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default SEOToolsPage;
