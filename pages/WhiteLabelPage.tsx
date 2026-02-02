import React, { useState } from 'react';
import { Palette, Globe, Upload, Eye, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const WhiteLabelPage: React.FC = () => {
    const [brandingConfig, setBrandingConfig] = useState({
        platformName: 'Your Learning Platform',
        logo: '',
        primaryColor: '#8B5CF6',
        secondaryColor: '#06B6D4',
        domain: 'yourplatform.com'
    });

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold text-gray-900">White Label Settings</h1>
                    <p className="mt-1 text-sm text-gray-500">Customize the platform with your branding</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Settings */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-8">
                            {/* Platform Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Platform Name</label>
                                <input
                                    type="text"
                                    value={brandingConfig.platformName}
                                    onChange={(e) => setBrandingConfig({ ...brandingConfig, platformName: e.target.value })}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>

                            {/* Logo Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Platform Logo</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                    <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                                    <p className="text-sm text-gray-600 mb-2">Click to upload your logo</p>
                                    <p className="text-xs text-gray-400">SVG, PNG up to 2MB</p>
                                </div>
                            </div>

                            {/* Colors */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-4">Brand Colors</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">Primary Color</label>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="color"
                                                value={brandingConfig.primaryColor}
                                                onChange={(e) => setBrandingConfig({ ...brandingConfig, primaryColor: e.target.value })}
                                                className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
                                            />
                                            <input
                                                type="text"
                                                value={brandingConfig.primaryColor}
                                                onChange={(e) => setBrandingConfig({ ...brandingConfig, primaryColor: e.target.value })}
                                                className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">Secondary Color</label>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="color"
                                                value={brandingConfig.secondaryColor}
                                                onChange={(e) => setBrandingConfig({ ...brandingConfig, secondaryColor: e.target.value })}
                                                className="w-12 h-12 border border-gray-300 rounded cursor-pointer"
                                            />
                                            <input
                                                type="text"
                                                value={brandingConfig.secondaryColor}
                                                onChange={(e) => setBrandingConfig({ ...brandingConfig, secondaryColor: e.target.value })}
                                                className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Custom Domain */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Custom Domain</label>
                                <input
                                    type="text"
                                    value={brandingConfig.domain}
                                    onChange={(e) => setBrandingConfig({ ...brandingConfig, domain: e.target.value })}
                                    placeholder="yourdomain.com"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                                <p className="text-sm text-gray-500 mt-2">Configure DNS settings to point to our servers</p>
                            </div>

                            <div className="flex gap-3">
                                <button className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium">
                                    Save Changes
                                </button>
                                <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium flex items-center gap-2">
                                    <Eye size={16} />
                                    Preview
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Preview */}
                    <div>
                        <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
                            <h3 className="font-semibold text-gray-900 mb-4">Live Preview</h3>
                            <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                                <div
                                    className="p-4 text-white"
                                    style={{ background: `linear-gradient(135deg, ${brandingConfig.primaryColor}, ${brandingConfig.secondaryColor})` }}
                                >
                                    <div className="text-xl font-bold">{brandingConfig.platformName}</div>
                                </div>
                                <div className="p-4 bg-gray-50">
                                    <div className="h-2 bg-gray-200 rounded mb-2"></div>
                                    <div className="h-2 bg-gray-200 rounded w-3/4 mb-4"></div>
                                    <button
                                        className="w-full py-2 text-white rounded font-medium"
                                        style={{ backgroundColor: brandingConfig.primaryColor }}
                                    >
                                        Button Preview
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhiteLabelPage;
