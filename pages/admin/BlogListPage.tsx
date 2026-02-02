import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Edit, Trash2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    status: 'draft' | 'published' | 'archived';
    published_at: string | null;
    view_count: number;
    created_at: string;
    category: string | null;
}

const BlogListPage: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'archived'>('all');

    useEffect(() => {
        fetchPosts();
    }, []);

    useEffect(() => {
        filterPosts();
    }, [posts, searchQuery, statusFilter]);

    const fetchPosts = async () => {
        try {
            const { data, error } = await supabase
                .from('blog_posts_cms')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setPosts(data || []);
        } catch (error) {
            console.error('Error fetching posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterPosts = () => {
        let filtered = posts;

        // Filter by status
        if (statusFilter !== 'all') {
            filtered = filtered.filter(post => post.status === statusFilter);
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(post =>
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.slug.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredPosts(filtered);
    };

    const deletePost = async (id: string) => {
        if (!confirm('Are you sure you want to delete this post?')) return;

        try {
            const { error } = await supabase
                .from('blog_posts_cms')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setPosts(posts.filter(post => post.id !== id));
        } catch (error) {
            console.error('Error deleting post:', error);
            alert('Failed to delete post');
        }
    };

    return (
        <AdminAuthGuard>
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
                                    <h1 className="text-3xl font-bold text-gray-900">Blog Posts</h1>
                                    <p className="mt-1 text-sm text-gray-500">{filteredPosts.length} posts</p>
                                </div>
                            </div>
                            <Link
                                to="/admin/blog/new"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition"
                            >
                                <Plus size={20} />
                                New Post
                            </Link>
                        </div>

                        {/* Filters */}
                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search posts..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value as any)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-violet focus:border-transparent"
                            >
                                <option value="all">All Status</option>
                                <option value="published">Published</option>
                                <option value="draft">Draft</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Posts List */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {loading ? (
                        <div className="bg-white rounded-xl border border-gray-200 p-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-violet mx-auto"></div>
                        </div>
                    ) : filteredPosts.length === 0 ? (
                        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                            <Eye className="mx-auto text-gray-400 mb-4" size={48} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts found</h3>
                            <p className="text-gray-500 mb-6">
                                {searchQuery || statusFilter !== 'all'
                                    ? 'Try adjusting your filters'
                                    : 'Get started by creating your first post'}
                            </p>
                            {!searchQuery && statusFilter === 'all' && (
                                <Link
                                    to="/admin/blog/new"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition"
                                >
                                    <Plus size={20} />
                                    Create Post
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredPosts.map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-xl font-semibold text-gray-900 truncate">
                                                    {post.title}
                                                </h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 ${post.status === 'published'
                                                    ? 'bg-green-100 text-green-800'
                                                    : post.status === 'draft'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {post.status}
                                                </span>
                                            </div>

                                            {post.excerpt && (
                                                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{post.excerpt}</p>
                                            )}

                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <Eye size={14} />
                                                    {post.view_count || 0} views
                                                </span>
                                                {post.category && (
                                                    <span className="px-2 py-0.5 bg-gray-100 rounded text-xs">{post.category}</span>
                                                )}
                                                <span>
                                                    {new Date(post.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <Link
                                                to={`/admin/blog/edit/${post.id}`}
                                                className="p-2 text-gray-400 hover:text-accent-violet hover:bg-gray-50 rounded-lg transition"
                                                title="Edit"
                                            >
                                                <Edit size={18} />
                                            </Link>
                                            <button
                                                onClick={() => deletePost(post.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default BlogListPage;
