import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Plus, TrendingUp, Users, Eye, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';
import { useAuth } from '../../components/AuthContext';

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    status: 'draft' | 'published' | 'archived';
    published_at: string | null;
    view_count: number;
    created_at: string;
}

interface Stats {
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    totalViews: number;
}

const AdminDashboardPage: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<Stats>({
        totalPosts: 0,
        publishedPosts: 0,
        draftPosts: 0,
        totalViews: 0
    });
    const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch all posts for stats
            const { data: posts, error } = await supabase
                .from('blog_posts_cms')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (posts) {
                setStats({
                    totalPosts: posts.length,
                    publishedPosts: posts.filter(p => p.status === 'published').length,
                    draftPosts: posts.filter(p => p.status === 'draft').length,
                    totalViews: posts.reduce((sum, p) => sum + (p.view_count || 0), 0)
                });

                setRecentPosts(posts.slice(0, 5));
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { label: 'Total Posts', value: stats.totalPosts, icon: FileText, color: 'bg-blue-500' },
        { label: 'Published', value: stats.publishedPosts, icon: Eye, color: 'bg-green-500' },
        { label: 'Drafts', value: stats.draftPosts, icon: Edit, color: 'bg-yellow-500' },
        { label: 'Total Views', value: stats.totalViews, icon: TrendingUp, color: 'bg-purple-500' }
    ];

    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                                <p className="mt-1 text-sm text-gray-500">Welcome back, {user?.email}</p>
                            </div>
                            <Link
                                to="/admin/blog/new"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition"
                            >
                                <Plus size={20} />
                                New Post
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {statCards.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    </div>
                                    <div className={`${stat.color} p-3 rounded-lg`}>
                                        <stat.icon className="text-white" size={24} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Recent Posts */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">Recent Posts</h2>
                            <Link
                                to="/admin/blog"
                                className="text-sm text-accent-violet hover:underline"
                            >
                                View all
                            </Link>
                        </div>

                        {loading ? (
                            <div className="p-8 text-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-violet mx-auto"></div>
                            </div>
                        ) : recentPosts.length === 0 ? (
                            <div className="p-8 text-center">
                                <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                                <p className="text-gray-500 mb-4">No blog posts yet</p>
                                <Link
                                    to="/admin/blog/new"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition"
                                >
                                    <Plus size={20} />
                                    Create Your First Post
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-200">
                                {recentPosts.map(post => (
                                    <Link
                                        key={post.id}
                                        to={`/admin/blog/edit/${post.id}`}
                                        className="block px-6 py-4 hover:bg-gray-50 transition"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                                                <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Eye size={14} />
                                                        {post.view_count || 0} views
                                                    </span>
                                                    <span>
                                                        {new Date(post.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${post.status === 'published'
                                                ? 'bg-green-100 text-green-800'
                                                : post.status === 'draft'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {post.status}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link
                            to="/admin/blog"
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group"
                        >
                            <FileText className="text-accent-violet mb-3 group-hover:scale-110 transition" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Posts</h3>
                            <p className="text-sm text-gray-500">View and edit all blog posts</p>
                        </Link>

                        <Link
                            to="/admin/blog/new"
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group"
                        >
                            <Plus className="text-green-500 mb-3 group-hover:scale-110 transition" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">New Post</h3>
                            <p className="text-sm text-gray-500">Create a new blog post</p>
                        </Link>

                        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group opacity-50 cursor-not-allowed">
                            <Users className="text-purple-500 mb-3" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Media Library</h3>
                            <p className="text-sm text-gray-500">Coming soon...</p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default AdminDashboardPage;
