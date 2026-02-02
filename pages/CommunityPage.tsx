import React, { useState } from 'react';
import { MessageCircle, ThumbsUp, Reply, Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface ForumPost {
  id: string;
  title: string;
  author: string;
  category: string;
  replies: number;
  views: number;
  likes: number;
  timestamp: string;
  excerpt: string;
}

const CommunityPage: React.FC = () => {
  const [posts] = useState<ForumPost[]>([
    {
      id: '1',
      title: 'How to handle API rate limits in n8n?',
      author: 'Karim Ahmed',
      category: 'Questions',
      replies: 12,
      views: 156,
      likes: 8,
      timestamp: '2 hours ago',
      excerpt: 'I\'m trying to build a workflow that calls an API multiple times...'
    },
    {
      id: '2',
      title: 'My first automation - Email to Slack!',
      author: 'Nadia Islam',
      category: 'Showcase',
      replies: 5,
      views: 89,
      likes: 15,
      timestamp: '5 hours ago',
      excerpt: 'Just completed my first n8n workflow and wanted to share...'
    },
    {
      id: '3',
      title: 'Best practices for error handling',
      author: 'Rifa Hassan',
      category: 'Discussion',
      replies: 23,
      views: 342,
      likes: 31,
      timestamp: '1 day ago',
      excerpt: 'What are the best practices you use for error handling in complex workflows?'
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Forum</h1>
          <p className="text-gray-600">Connect with other n8n enthusiasts in Bangladesh</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <button className="w-full py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium">
                + New Discussion
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {['All Posts', 'Questions', 'Showcase', 'Discussion', 'Tutorials', 'Announcements'].map((cat) => (
                  <button
                    key={cat}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 text-sm"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="lg:col-span-3 space-y-4">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-violet to-accent-cyan rounded-full flex items-center justify-center text-white font-bold shrink-0">
                    {post.author.charAt(0)}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">{post.timestamp}</span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>

                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MessageCircle size={16} />
                        {post.replies} replies
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp size={16} />
                        {post.likes} likes
                      </div>
                      <span>{post.views} views</span>
                      <span>by {post.author}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
