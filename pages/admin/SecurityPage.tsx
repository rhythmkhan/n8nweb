import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Key, Smartphone, Lock, AlertTriangle } from 'lucide-react';
import AdminAuthGuard from '../../components/AdminAuthGuard';

const SecurityPage: React.FC = () => {
    const [twoFAEnabled, setTwoFAEnabled] = useState(false);
    const [qrCode, setQrCode] = useState('');

    const enable2FA = () => {
        // Generate QR code
        setQrCode('QR_CODE_PLACEHOLDER');
        alert('Scan the QR code with your authenticator app!');
    };

    return (
        <AdminAuthGuard requiredRole="super_admin">
            <div className="min-h-screen bg-gray-50">
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                <ArrowLeft size={24} />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Security Settings</h1>
                                <p className="mt-1 text-sm text-gray-500">Protect your admin account</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                    {/* 2FA */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Smartphone size={20} />
                            Two-Factor Authentication (2FA)
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Add an extra layer of security by requiring a code from your phone when signing in.
                        </p>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                {twoFAEnabled ? (
                                    <Shield className="text-green-600" size={24} />
                                ) : (
                                    <AlertTriangle className="text-yellow-600" size={24} />
                                )}
                                <div>
                                    <p className="font-medium text-gray-900">
                                        {twoFAEnabled ? 'Enabled' : 'Disabled'}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {twoFAEnabled ? 'Your account is protected' : 'Enable for better security'}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    if (!twoFAEnabled) enable2FA();
                                    setTwoFAEnabled(!twoFAEnabled);
                                }}
                                className={`px-4 py-2 rounded-lg transition ${twoFAEnabled
                                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                        : 'bg-green-600 text-white hover:bg-green-700'
                                    }`}
                            >
                                {twoFAEnabled ? 'Disable' : 'Enable'}
                            </button>
                        </div>
                    </div>

                    {/* IP Whitelist */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Lock size={20} />
                            IP Whitelist
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Only allow admin access from specific IP addresses
                        </p>
                        <textarea
                            placeholder="Enter IP addresses, one per line"
                            rows={4}
                            className="w-full border border-gray-200 rounded-lg p-3 font-mono text-sm"
                        />
                        <button className="mt-3 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90">
                            Save Whitelist
                        </button>
                    </div>

                    {/* Session Management */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Key size={20} />
                            Session Settings
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Session Timeout (minutes)
                                </label>
                                <input
                                    type="number"
                                    defaultValue="30"
                                    className="w-full border border-gray-200 rounded-lg p-3"
                                />
                            </div>
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="rounded" defaultChecked />
                                <span className="text-sm text-gray-700">Auto-logout on browser close</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="rounded" />
                                <span className="text-sm text-gray-700">Require password for sensitive actions</span>
                            </label>
                        </div>
                    </div>

                    {/* Activity Monitor */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Security Events</h2>
                        <div className="space-y-3">
                            {[
                                { event: 'Successful login', time: '5 minutes ago', ip: '103.xxx.xxx.xxx' },
                                { event: 'Failed login attempt', time: '2 hours ago', ip: '192.xxx.xxx.xxx' },
                                { event: 'Password changed', time: '1 day ago', ip: '103.xxx.xxx.xxx' }
                            ].map((log, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-900">{log.event}</p>
                                        <p className="text-sm text-gray-500">IP: {log.ip}</p>
                                    </div>
                                    <span className="text-sm text-gray-500">{log.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default SecurityPage;
