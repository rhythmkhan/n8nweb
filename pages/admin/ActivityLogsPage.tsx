import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Activity, User, Edit, Trash, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface LogEntry {
    id: string;
    action: string;
    user: string;
    timestamp: string;
    icon: 'edit' | 'delete' | 'create';
}

const ActivityLogsPage: React.FC = () => {
    const mockLogs: LogEntry[] = [
        { id: '1', action: 'Created blog post "Getting Started with n8n"', user: 'seratul.alim@gmail.com', timestamp: '2 minutes ago', icon: 'create' },
        { id: '2', action: 'Updated user role for john@example.com', user: 'admin@site.com', timestamp: '15 minutes ago', icon: 'edit' },
        { id: '3', action: 'Deleted old draft post', user: 'seratul.alim@gmail.com', timestamp: '1 hour ago', icon: 'delete' }
    ];

    const getIcon = (type: string) => {
        switch (type) {
            case 'edit': return <Edit size={16} className="text-blue-600" />;
            case 'delete': return <Trash size={16} className="text-red-600" />;
            case 'create': return <Plus size={16} className="text-green-600" />;
            default: return <Activity size={16} />;
        }
    };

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
                                <h1 className="text-3xl font-bold text-gray-900">Activity Logs</h1>
                                <p className="mt-1 text-sm text-gray-500">Track admin actions and changes</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div className="divide-y divide-gray-200">
                            {mockLogs.map((log, index) => (
                                <motion.div
                                    key={log.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 hover:bg-gray-50"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-gray-100 rounded-lg">
                                            {getIcon(log.icon)}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-gray-900 font-medium">{log.action}</p>
                                            <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <User size={14} />
                                                    {log.user}
                                                </span>
                                                <span>{log.timestamp}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h3 className="font-semibold text-yellow-900 mb-1">Coming Soon</h3>
                        <p className="text-sm text-yellow-800">
                            Full activity logging will track all admin actions, login attempts, and content changes.
                        </p>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default ActivityLogsPage;
