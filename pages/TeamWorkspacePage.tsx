import React, { useState } from 'react';
import { Users, Plus, Settings, Crown, Shield, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const TeamWorkspacePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('members');

    const team = {
        name: 'Automation Squad',
        plan: 'Enterprise',
        members: 12,
        workflows: 47,
        storage: '2.3 GB / 10 GB'
    };

    const members = [
        { name: 'Karim Ahmed', email: 'karim@company.com', role: 'owner', avatar: 'K', lastActive: '2 min ago' },
        { name: 'Nadia Islam', email: 'nadia@company.com', role: 'admin', avatar: 'N', lastActive: '5 min ago' },
        { name: 'Rifa Hassan', email: 'rifa@company.com', role: 'member', avatar: 'R', lastActive: '1 hour ago' },
        { name: 'Arif Khan', email: 'arif@company.com', role: 'member', avatar: 'A', lastActive: '3 hours ago' }
    ];

    const roles = [
        { name: 'Owner', permissions: ['All permissions', 'Billing access', 'Delete workspace'], color: 'text-purple-600' },
        { name: 'Admin', permissions: ['Manage members', 'Edit all workflows', 'View analytics'], color: 'text-blue-600' },
        { name: 'Member', permissions: ['Create workflows', 'View team content', 'Collaborate'], color: 'text-green-600' },
        { name: 'Viewer', permissions: ['View workflows', 'Comment only', 'No editing'], color: 'text-gray-600' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                                <Users className="text-accent-violet" size={32} />
                                {team.name}
                            </h1>
                            <p className="mt-1 text-sm text-gray-500 flex items-center gap-2">
                                <Crown className="text-yellow-500" size={16} />
                                {team.plan} Plan • {team.members} members
                            </p>
                        </div>
                        <button className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition flex items-center gap-2">
                            <UserPlus size={20} />
                            Invite Members
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                        { label: 'Team Members', value: team.members, icon: Users },
                        { label: 'Shared Workflows', value: team.workflows, icon: Shield },
                        { label: 'Storage Used', value: team.storage, icon: Settings }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6"
                        >
                            <stat.icon className="text-accent-violet mb-3" size={24} />
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="border-b border-gray-200">
                        <div className="flex">
                            {['members', 'roles', 'settings'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-4 font-medium capitalize transition ${activeTab === tab
                                            ? 'text-accent-violet border-b-2 border-accent-violet'
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6">
                        {/* Members Tab */}
                        {activeTab === 'members' && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Team Members</h2>
                                <div className="space-y-3">
                                    {members.map((member, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-accent-violet to-accent-cyan rounded-full flex items-center justify-center text-white font-bold text-lg">
                                                    {member.avatar}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                                                    <p className="text-sm text-gray-500">{member.email}</p>
                                                    <p className="text-xs text-gray-400">Last active: {member.lastActive}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <select
                                                    value={member.role}
                                                    className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
                                                >
                                                    <option value="owner">Owner</option>
                                                    <option value="admin">Admin</option>
                                                    <option value="member">Member</option>
                                                    <option value="viewer">Viewer</option>
                                                </select>
                                                {member.role !== 'owner' && (
                                                    <button className="text-sm text-red-600 hover:text-red-700">Remove</button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Roles Tab */}
                        {activeTab === 'roles' && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Role Permissions</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {roles.map((role, i) => (
                                        <div key={i} className="p-6 border-2 border-gray-200 rounded-xl hover:border-accent-violet transition">
                                            <h3 className={`text-lg font-bold ${role.color} mb-4`}>{role.name}</h3>
                                            <ul className="space-y-2">
                                                {role.permissions.map((perm, j) => (
                                                    <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                                                        <div className="w-1.5 h-1.5 bg-accent-violet rounded-full"></div>
                                                        {perm}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Workspace Settings</h2>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Workspace Name</label>
                                        <input
                                            type="text"
                                            defaultValue={team.name}
                                            className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Workspace URL</label>
                                        <div className="flex items-center gap-2 max-w-md">
                                            <span className="text-gray-500">then8nbd.com/team/</span>
                                            <input
                                                type="text"
                                                defaultValue="automation-squad"
                                                className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-gray-200">
                                        <h3 className="font-semibold text-gray-900 mb-4">Danger Zone</h3>
                                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                                            Delete Workspace
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamWorkspacePage;
