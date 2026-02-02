import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save, Globe, Mail, Facebook, Twitter, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface SiteSettings {
    site_name: string;
    site_tagline: string;
    site_description: string;
    contact_email: string;
    contact_phone: string;
    address: string;
    facebook_url: string;
    twitter_url: string;
    instagram_url: string;
    linkedin_url: string;
    google_analytics_id: string;
    default_meta_title: string;
    default_meta_description: string;
}

const SiteSettingsPage: React.FC = () => {
    const [settings, setSettings] = useState<SiteSettings>({
        site_name: 'The N8N BD',
        site_tagline: 'Master n8n Automation in Bangla',
        site_description: 'Learn n8n workflow automation with hands-on Bangla tutorials.',
        contact_email: 'contact@then8nbd.com',
        contact_phone: '+880 1XXX-XXXXXX',
        address: 'Dhaka, Bangladesh',
        facebook_url: '',
        twitter_url: '',
        instagram_url: '',
        linkedin_url: '',
        google_analytics_id: '',
        default_meta_title: 'The N8N BD - n8n Automation Training in Bangladesh',
        default_meta_description: 'Learn n8n workflow automation with practical Bangla tutorials, ready templates, and hands-on projects.'
    });
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        // In a real app, save to database
        setTimeout(() => {
            setSaving(false);
            alert('Settings saved!');
        }, 1000);
    };

    return (
        <AdminAuthGuard requred Role="super_admin">
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                    <ArrowLeft size={24} />
                                </Link>
                                <h1 className="text-2xl font-bold text-gray-900">Site Settings</h1>
                            </div>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
                            >
                                <Save size={16} className="inline mr-2" />
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                    {/* General */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Globe size={20} />
                            General Information
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                                <input
                                    type="text"
                                    value={settings.site_name}
                                    onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                                <input
                                    type="text"
                                    value={settings.site_tagline}
                                    onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                <textarea
                                    value={settings.site_description}
                                    onChange={(e) => setSettings({ ...settings, site_description: e.target.value })}
                                    rows={3}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Mail size={20} />
                            Contact Information
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    value={settings.contact_email}
                                    onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                <input
                                    type="tel"
                                    value={settings.contact_phone}
                                    onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                                <input
                                    type="text"
                                    value={settings.address}
                                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Media Links</h2>
                        <div className="space-y-4">
                            {[
                                { icon: Facebook, label: 'Facebook', key: 'facebook_url' },
                                { icon: Twitter, label: 'Twitter', key: 'twitter_url' },
                                { icon: Instagram, label: 'Instagram', key: 'instagram_url' }
                            ].map(({ icon: Icon, label, key }) => (
                                <div key={key}>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                        <Icon size={16} />
                                        {label}
                                    </label>
                                    <input
                                        type="url"
                                        value={settings[key as keyof SiteSettings] as string}
                                        onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                                        placeholder={`https://${label.toLowerCase()}.com/yourpage`}
                                        className="w-full border border-gray-200 rounded-lg p-3"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* SEO Defaults */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">SEO Defaults</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Default Meta Title</label>
                                <input
                                    type="text"
                                    value={settings.default_meta_title}
                                    onChange={(e) => setSettings({ ...settings, default_meta_title: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Default Meta Description</label>
                                <textarea
                                    value={settings.default_meta_description}
                                    onChange={(e) => setSettings({ ...settings, default_meta_description: e.target.value })}
                                    rows={3}
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Google Analytics ID</label>
                                <input
                                    type="text"
                                    value={settings.google_analytics_id}
                                    onChange={(e) => setSettings({ ...settings, google_analytics_id: e.target.value })}
                                    placeholder="G-XXXXXXXXXX"
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default SiteSettingsPage;
