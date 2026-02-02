import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Send, Eye, Plus, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface EmailTemplate {
    id: string;
    name: string;
    subject: string;
    type: 'welcome' | 'newsletter' | 'notification' | 'custom';
    lastUsed?: string;
}

const EmailManagerPage: React.FC = () => {
    const [templates, setTemplates] = useState<EmailTemplate[]>([
        { id: '1', name: 'Welcome Email', subject: 'Welcome to The N8N BD!', type: 'welcome', lastUsed: '2 days ago' },
        { id: '2', name: 'Weekly Newsletter', subject: 'This Week in n8n Automation', type: 'newsletter', lastUsed: '1 week ago' },
        { id: '3', name: 'Course Enrollment', subject: 'You\'re enrolled in {course_name}', type: 'notification' }
    ]);

    const [smtpConfig, setSmtpConfig] = useState({
        host: 'smtp.gmail.com',
        port: '587',
        username: '',
        password: '',
        from_name: 'The N8N BD',
        from_email: 'noreply@then8nbd.com'
    });

    return (
        <AdminAuthGuard requiredRole="admin">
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
                                    <h1 className="text-3xl font-bold text-gray-900">Email Manager</h1>
                                    <p className="mt-1 text-sm text-gray-500">Manage email templates and campaigns</p>
                                </div>
                            </div>
                            <button className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                                <Plus size={16} />
                                New Template
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition cursor-pointer"
                        >
                            <Send className="text-blue-600 mb-3" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Send Newsletter</h3>
                            <p className="text-sm text-gray-500">Compose and send to all subscribers</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition cursor-pointer"
                        >
                            <Mail className="text-green-600 mb-3" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Test Email</h3>
                            <p className="text-sm text-gray-500">Send a test email to yourself</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition cursor-pointer"
                        >
                            <Eye className="text-purple-600 mb-3" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Logs</h3>
                            <p className="text-sm text-gray-500">View sent email history</p>
                        </motion.div>
                    </div>

                    {/* Email Templates */}
                    <div className="bg-white rounded-xl border border-gray-200 mb-8">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Email Templates</h2>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {templates.map((template, index) => (
                                <motion.div
                                    key={template.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 hover:bg-gray-50"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900">{template.name}</h3>
                                            <p className="text-sm text-gray-600 mt-1">{template.subject}</p>
                                            <div className="flex items-center gap-4 mt-2">
                                                <span className="text-xs text-gray-500">Type: {template.type}</span>
                                                {template.lastUsed && (
                                                    <span className="text-xs text-gray-500">Last used: {template.lastUsed}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                                                <Eye size={18} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-accent-violet hover:bg-purple-50 rounded-lg transition">
                                                <Edit size={18} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* SMTP Configuration */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">SMTP Configuration</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
                                <input
                                    type="text"
                                    value={smtpConfig.host}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, host: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
                                <input
                                    type="text"
                                    value={smtpConfig.port}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, port: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                                <input
                                    type="text"
                                    value={smtpConfig.username}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, username: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={smtpConfig.password}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, password: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">From Name</label>
                                <input
                                    type="text"
                                    value={smtpConfig.from_name}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, from_name: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">From Email</label>
                                <input
                                    type="email"
                                    value={smtpConfig.from_email}
                                    onChange={(e) => setSmtpConfig({ ...smtpConfig, from_email: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                                Save Configuration
                            </button>
                            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                                Test Connection
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default EmailManagerPage;
