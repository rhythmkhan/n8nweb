import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Upload, Eye } from 'lucide-react';
import AdminAuthGuard from '../../components/AdminAuthGuard';

const ThemeCustomizerPage: React.FC = () => {
    const [colors, setColors] = useState({
        primary: '#8B5CF6',
        secondary: '#06B6D4',
        accent: '#F59E0B',
        background: '#FFFFFF',
        text: '#1F2937'
    });

    return (
        <AdminAuthGuard requiredRole="admin">
            <div className="min-h-screen bg-gray-50">
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                    <ArrowLeft size={24} />
                                </Link>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Theme Customizer</h1>
                                    <p className="mt-1 text-sm text-gray-500">Customize your site's appearance</p>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90">
                                Save Theme
                            </button>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Color Scheme */}
                        <div className="space-y-6">
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <Palette size={20} />
                                    Color Scheme
                                </h2>
                                <div className="space-y-4">
                                    {Object.entries(colors).map(([key, value]) => (
                                        <div key={key}>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                                                {key} Color
                                            </label>
                                            <div className="flex gap-3">
                                                <input
                                                    type="color"
                                                    value={value}
                                                    onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
                                                    className="h-10 w-20 rounded cursor-pointer"
                                                />
                                                <input
                                                    type="text"
                                                    value={value}
                                                    onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
                                                    className="flex-1 border border-gray-200 rounded-lg px-3 font-mono text-sm"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Logo & Favicon */}
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Branding</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Logo</label>
                                        <button className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-accent-violet">
                                            <Upload size={20} />
                                            Upload Logo
                                        </button>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Favicon</label>
                                        <button className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-accent-violet">
                                            <Upload size={20} />
                                            Upload Favicon
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Preview */}
                        <div>
                            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-8">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <Eye size={20} />
                                    Live Preview
                                </h2>
                                <div className="border border-gray-200 rounded-lg p-6" style={{ backgroundColor: colors.background, color: colors.text }}>
                                    <h1 className="text-2xl font-bold mb-4" style={{ color: colors.primary }}>
                                        Preview Heading
                                    </h1>
                                    <p className="mb-4">This is how your text will look with the current color scheme.</p>
                                    <button
                                        className="px-4 py-2 rounded-lg text-white"
                                        style={{ backgroundColor: colors.primary }}
                                    >
                                        Primary Button
                                    </button>
                                    <button
                                        className="ml-2 px-4 py-2 rounded-lg text-white"
                                        style={{ backgroundColor: colors.secondary }}
                                    >
                                        Secondary Button
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default ThemeCustomizerPage;
