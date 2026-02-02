import React, { useState } from 'react';
import { Users, DollarSign, Share2, Copy, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const ReferralProgramPage: React.FC = () => {
    const [referralCode] = useState('N8N-KARIM-2024');
    const referralLink = `https://then8nbd.com/ref/${referralCode}`;

    const stats = {
        totalReferrals: 12,
        activeReferrals: 8,
        totalEarnings: 450,
        pendingEarnings: 120
    };

    const referrals = [
        { name: 'Nadia Islam', status: 'active', earned: 50, date: '2024-01-15' },
        { name: 'Rifa Hassan', status: 'active', earned: 50, date: '2024-01-20' },
        { name: 'Arif Khan', status: 'pending', earned: 0, date: '2024-02-01' }
    ];

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold mb-4">Earn with Referrals</h1>
                    <p className="text-xl opacity-90 mb-8">
                        Invite friends and earn ৳500 for each paid subscription
                    </p>
                    <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur rounded-xl p-6">
                        <p className="text-sm opacity-80 mb-2">Your Referral Link</p>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={referralLink}
                                readOnly
                                className="flex-1 px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50"
                            />
                            <button
                                onClick={() => copyToClipboard(referralLink)}
                                className="px-6 py-3 bg-white text-accent-violet rounded-lg hover:bg-opacity-90 transition font-medium flex items-center gap-2"
                            >
                                <Copy size={16} />
                                Copy
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Total Referrals', value: stats.totalReferrals, icon: Users, color: 'text-blue-600' },
                        { label: 'Active Subscribers', value: stats.activeReferrals, icon: TrendingUp, color: 'text-green-600' },
                        { label: 'Total Earnings', value: `৳${stats.totalEarnings}`, icon: DollarSign, color: 'text-purple-600' },
                        { label: 'Pending', value: `৳${stats.pendingEarnings}`, icon: DollarSign, color: 'text-orange-600' }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6"
                        >
                            <stat.icon className={stat.color} size={24} />
                            <p className="text-3xl font-bold text-gray-900 mt-3 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* How It Works */}
                <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '1',
                                title: 'Share Your Link',
                                desc: 'Send your unique referral link to friends and colleagues'
                            },
                            {
                                step: '2',
                                title: 'They Subscribe',
                                desc: 'Your referral signs up and subscribes to a paid plan'
                            },
                            {
                                step: '3',
                                title: 'You Earn',
                                desc: 'Get ৳500 for each successful paid subscription'
                            }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-accent-violet to-accent-cyan text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Share Options */}
                <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Share on Social Media</h2>
                    <div className="flex flex-wrap gap-4">
                        {[
                            { name: 'Facebook', color: 'bg-blue-600', icon: '📘' },
                            { name: 'WhatsApp', color: 'bg-green-600', icon: '💬' },
                            { name: 'Twitter', color: 'bg-sky-500', icon: '🐦' },
                            { name: 'LinkedIn', color: 'bg-blue-700', icon: '💼' },
                            { name: 'Email', color: 'bg-gray-700', icon: '📧' }
                        ].map((platform, i) => (
                            <button
                                key={i}
                                className={`px-6 py-3 ${platform.color} text-white rounded-lg hover:opacity-90 transition flex items-center gap-2`}
                            >
                                <span className="text-xl">{platform.icon}</span>
                                {platform.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Referral History */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900">Your Referrals</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Earned</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {referrals.map((ref, i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-gradient-to-br from-accent-violet to-accent-cyan rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                    {ref.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-gray-900">{ref.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${ref.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {ref.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                            ৳{ref.earned}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                            {new Date(ref.date).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReferralProgramPage;
