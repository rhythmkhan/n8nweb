import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Upload, Database, HardDrive } from 'lucide-react';
import AdminAuthGuard from '../../components/AdminAuthGuard';

const BackupPage: React.FC = () => {
    const handleExport = (table: string) => {
        alert(`Exporting ${table}...`);
        // Would generate JSON/CSV export
    };

    return (
        <AdminAuthGuard requiredRole="super_admin">
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                <ArrowLeft size={24} />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Backup & Export</h1>
                                <p className="mt-1 text-sm text-gray-500">Download and restore your data</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                    {/* Export Section */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Download size={20} />
                            Export Data
                        </h2>
                        <div className="space-y-3">
                            {['Blog Posts', 'Users', 'Media Files', 'Site Settings'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => handleExport(item)}
                                    className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                                >
                                    <div className="flex items-center gap-3">
                                        <Database size={20} className="text-gray-400" />
                                        <span className="font-medium text-gray-900">{item}</span>
                                    </div>
                                    <Download size={16} className="text-gray-400" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Full Backup */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <HardDrive size={20} />
                            Full Site Backup
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Download a complete backup of all your site data including blog posts, users, media, and settings.
                        </p>
                        <button className="w-full py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium">
                            Download Full Backup (.zip)
                        </button>
                    </div>

                    {/* Restore */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Upload size={20} />
                            Restore from Backup
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Upload a backup file to restore your site data.
                        </p>
                        <label className="block w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-accent-violet transition cursor-pointer">
                            <Upload size={20} className="inline mr-2" />
                            Select Backup File
                            <input type="file" accept=".zip,.json" className="hidden" />
                        </label>
                    </div>

                    {/* Warning */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h3 className="font-semibold text-red-900 mb-1 flex items-center gap-2">
                            ⚠️ Important
                        </h3>
                        <p className="text-sm text-red-800">
                            Restoring from backup will overwrite existing data. Always download a current backup before restoring.
                        </p>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default BackupPage;
