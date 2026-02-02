import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, Shield, Mail, Calendar, Crown, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface User {
    id: string;
    email: string;
    created_at: string;
    last_sign_in_at: string | null;
    role?: string;
}

const UserManagementPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingUserId, setEditingUserId] = useState<string | null>(null);
    const [selectedRole, setSelectedRole] = useState<string>('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        if (!supabase) {
            setLoading(false);
            return;
        }

        try {
            // Fetch all users from auth.users (requires service role key for production)
            // For now, we'll fetch from user_roles and join with auth metadata
            const { data: roles, error: rolesError } = await supabase
                .from('user_roles')
                .select('*');

            if (rolesError) throw rolesError;

            // Get all authenticated users' metadata
            const { data: { users: authUsers }, error: authError } = await supabase.auth.admin.listUsers();

            if (authError) {
                console.error('Auth error:', authError);
                // Fallback: just show users with roles
                const usersWithRoles = roles?.map(r => ({
                    id: r.user_id,
                    email: 'User ' + r.user_id.substring(0, 8),
                    created_at: r.created_at,
                    last_sign_in_at: null,
                    role: r.role
                })) || [];
                setUsers(usersWithRoles);
            } else {
                // Merge auth users with roles
                const mergedUsers = authUsers.map(user => {
                    const userRole = roles?.find(r => r.user_id === user.id);
                    return {
                        id: user.id,
                        email: user.email || 'No email',
                        created_at: user.created_at,
                        last_sign_in_at: user.last_sign_in_at,
                        role: userRole?.role
                    };
                });
                setUsers(mergedUsers);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateUserRole = async (userId: string, newRole: string) => {
        if (!supabase) return;

        try {
            const { error } = await supabase
                .from('user_roles')
                .upsert({
                    user_id: userId,
                    role: newRole
                });

            if (error) throw error;

            // Update local state
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
            setEditingUserId(null);
        } catch (error) {
            console.error('Error updating role:', error);
            alert('Failed to update role');
        }
    };

    const removeUserRole = async (userId: string) => {
        if (!confirm('Remove this user\'s admin role?')) return;
        if (!supabase) return;

        try {
            const { error } = await supabase
                .from('user_roles')
                .delete()
                .eq('user_id', userId);

            if (error) throw error;

            setUsers(users.map(u => u.id === userId ? { ...u, role: undefined } : u));
        } catch (error) {
            console.error('Error removing role:', error);
            alert('Failed to remove role');
        }
    };

    const getRoleBadge = (role?: string) => {
        if (!role) return <span className="text-xs text-gray-400">No role</span>;

        const colors = {
            super_admin: 'bg-purple-100 text-purple-800',
            admin: 'bg-blue-100 text-blue-800',
            editor: 'bg-green-100 text-green-800',
            viewer: 'bg-gray-100 text-gray-800'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
                {role === 'super_admin' && <Crown className="inline mr-1" size={12} />}
                {role.replace('_', ' ')}
            </span>
        );
    };

    return (
        <AdminAuthGuard requiredRole="super_admin">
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
                                    <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                                    <p className="mt-1 text-sm text-gray-500">{users.length} users total</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {loading ? (
                        <div className="bg-white rounded-xl border border-gray-200 p-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-violet mx-auto"></div>
                        </div>
                    ) : users.length === 0 ? (
                        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                            <Users className="mx-auto text-gray-400 mb-4" size={48} />
                            <p className="text-gray-500">No users found</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                User
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Role
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Joined
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Last Sign In
                                            </th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {users.map((user, index) => (
                                            <motion.tr
                                                key={user.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                className="hover:bg-gray-50"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gradient-to-br from-accent-violet to-accent-cyan rounded-full flex items-center justify-center text-white font-semibold">
                                                            {user.email.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">{user.email}</p>
                                                            <p className="text-xs text-gray-500">{user.id.substring(0, 8)}...</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {editingUserId === user.id ? (
                                                        <select
                                                            value={selectedRole}
                                                            onChange={(e) => setSelectedRole(e.target.value)}
                                                            onBlur={() => {
                                                                if (selectedRole) updateUserRole(user.id, selectedRole);
                                                                else setEditingUserId(null);
                                                            }}
                                                            className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                                                            autoFocus
                                                        >
                                                            <option value="">Select role...</option>
                                                            <option value="super_admin">Super Admin</option>
                                                            <option value="admin">Admin</option>
                                                            <option value="editor">Editor</option>
                                                            <option value="viewer">Viewer</option>
                                                        </select>
                                                    ) : (
                                                        getRoleBadge(user.role)
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={14} />
                                                        {new Date(user.created_at).toLocaleDateString()}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'Never'}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button
                                                            onClick={() => {
                                                                setEditingUserId(user.id);
                                                                setSelectedRole(user.role || '');
                                                            }}
                                                            className="p-2 text-gray-400 hover:text-accent-violet hover:bg-gray-100 rounded-lg transition"
                                                            title="Edit role"
                                                        >
                                                            <Edit2 size={16} />
                                                        </button>
                                                        {user.role && (
                                                            <button
                                                                onClick={() => removeUserRole(user.id)}
                                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                                                                title="Remove role"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Info Box */}
                    <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex gap-3">
                            <Shield className="text-blue-600 shrink-0" size={20} />
                            <div>
                                <h3 className="font-semibold text-blue-900 mb-1">Role Hierarchy</h3>
                                <ul className="text-sm text-blue-800 space-y-1">
                                    <li><strong>Super Admin:</strong> Full access to all features including user management</li>
                                    <li><strong>Admin:</strong> Can manage content and settings</li>
                                    <li><strong>Editor:</strong> Can create and edit blog posts</li>
                                    <li><strong>Viewer:</strong> Read-only access to admin area</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default UserManagementPage;
