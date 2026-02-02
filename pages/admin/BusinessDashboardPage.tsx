import React from 'react';
import { TrendingUp, Users, DollarSign, BarChart3, Clock, Target } from 'lucide-react';
import { motion } from 'antml:parameter>
import AdminAuthGuard from '../../components/AdminAuthGuard';

const BusinessDashboardPage: React.FC = () => {
    const metrics = {
        revenue: { value: '$12,450', change: '+23%', trend: 'up' },
        activeUsers: { value: '1,234', change: '+15%', trend: 'up' },
        conversions: { value: '8.4%', change: '+2.1%', trend: 'up' },
        avgSessionTime: { value: '24 min', change: '+5%', trend: 'up' }
    };

    const topCourses = [
        { name: 'n8n Fundamentals', enrollments: 456, revenue: '$4,560', completion: 78 },
        { name: 'Advanced Automation', enrollments: 234, revenue: '$3,510', completion: 65 },
        { name: 'API Integration Mastery', enrollments: 189, revenue: '$2,835', completion: 82 }
    ];

    const userBehavior = {
        mostViewedPages: [
            { page: 'Course Catalog', views: 12453 },
            { page: 'Blog', views: 8234 },
            { page: 'Workflow Library', views: 6789 }
        ],
        dropOffPoints: [
            { stage: 'Course Selection', rate: '12%' },
            { stage: 'Payment Page', rate: '34%' },
            { stage: 'Video Lessons', rate: '8%' }
        ]
    };

    return (
        <AdminAuthGuard requiredRole="super_admin">
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <h1 className="text-3xl font-bold text-gray-900">Business Intelligence</h1>
                        <p className="mt-1 text-sm text-gray-500">Detailed analytics and insights</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {[
                            { label: 'Total Revenue', data: metrics.revenue, icon: DollarSign, color: 'text-green-600' },
                            { label: 'Active Users', data: metrics.activeUsers, icon: Users, color: 'text-blue-600' },
                            { label: 'Conversion Rate', data: metrics.conversions, icon: Target, color: 'text-purple-600' },
                            { label: 'Avg Session Time', data: metrics.avgSessionTime, icon: Clock, color: 'text-orange-600' }
                        ].map((metric, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-xl border border-gray-200 p-6"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <metric.icon className={metric.color} size={24} />
                                    <span className={`text-sm font-medium ${metric.data.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                        {metric.data.change}
                                    </span>
                                </div>
                                <p className="text-3xl font-bold text-gray-900 mb-1">{metric.data.value}</p>
                                <p className="text-sm text-gray-500">{metric.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        {/* Top Courses */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <TrendingUp size={20} />
                                Top Performing Courses
                            </h2>
                            <div className="space-y-4">
                                {topCourses.map((course, i) => (
                                    <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-medium text-gray-900">{course.name}</h3>
                                            <span className="text-sm font-bold text-green-600">{course.revenue}</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <span>{course.enrollments} enrollments</span>
                                            <span>•</span>
                                            <span>{course.completion}% completion</span>
                                        </div>
                                        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-accent-violet h-2 rounded-full"
                                                style={{ width: `${course.completion}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* User Behavior */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 size={20} />
                                User Behavior
                            </h2>
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Most Viewed Pages</h3>
                                <div className="space-y-2">
                                    {userBehavior.mostViewedPages.map((page, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600">{page.page}</span>
                                            <span className="text-sm font-medium text-gray-900">{page.views.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Drop-off Points</h3>
                                <div className="space-y-2">
                                    {userBehavior.dropOffPoints.map((point, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600">{point.stage}</span>
                                            <span className="text-sm font-medium text-red-600">{point.rate}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Predictive Analytics */}
                    <div className="bg-gradient-to-r from-accent-violet to-accent-cyan rounded-xl p-6 text-white">
                        <h2 className="text-xl font-bold mb-4">🔮 AI Predictions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm opacity-90 mb-1">Projected Revenue (30 days)</p>
                                <p className="text-2xl font-bold">$18,500</p>
                            </div>
                            <div>
                                <p className="text-sm opacity-90 mb-1">Expected New Users</p>
                                <p className="text-2xl font-bold">+427</p>
                            </div>
                            <div>
                                <p className="text-sm opacity-90 mb-1">Growth Rate</p>
                                <p className="text-2xl font-bold">+28%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default BusinessDashboardPage;
