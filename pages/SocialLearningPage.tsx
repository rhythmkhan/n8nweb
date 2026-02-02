import React, { useState } from 'react';
import { Users, Plus, MessageCircle, BookOpen, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface StudyGroup {
    id: string;
    name: string;
    members: number;
    topic: string;
    nextSession: string;
    avatar: string;
}

const SocialLearningPage: React.FC = () => {
    const [groups] = useState<StudyGroup[]>([
        {
            id: '1',
            name: 'n8n Beginners Circle',
            members: 24,
            topic: 'n8n Fundamentals',
            nextSession: 'Tomorrow, 8 PM',
            avatar: '🎯'
        },
        {
            id: '2',
            name: 'API Automation Masters',
            members: 15,
            topic: 'Advanced Integrations',
            nextSession: 'Friday, 7 PM',
            avatar: '🌐'
        },
        {
            id: '3',
            name: 'Workflow Review Squad',
            members: 31,
            topic: 'Peer Code Reviews',
            nextSession: 'Wednesday, 6 PM',
            avatar: '👥'
        }
    ]);

    const mentors = [
        { name: 'Karim Ahmed', specialty: 'API Integration', sessions: 47, rating: 4.9 },
        { name: 'Nadia Islam', specialty: 'Workflow Design', sessions: 52, rating: 5.0 },
        { name: 'Rifa Hassan', specialty: 'Automation Strategy', sessions: 38, rating: 4.8 }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Learning</h1>
                    <p className="text-gray-600">Learn together, grow faster</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Study Groups */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                    <Users className="text-accent-violet" size={24} />
                                    Study Groups
                                </h2>
                                <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition flex items-center gap-2">
                                    <Plus size={16} />
                                    Create Group
                                </button>
                            </div>

                            <div className="space-y-4">
                                {groups.map((group, i) => (
                                    <motion.div
                                        key={group.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl hover:shadow-lg transition"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="text-4xl">{group.avatar}</div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">{group.name}</h3>
                                                <p className="text-gray-600 mb-3">Topic: {group.topic}</p>
                                                <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                                                    <span className="flex items-center gap-1">
                                                        <Users size={14} />
                                                        {group.members} members
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MessageCircle size={14} />
                                                        Next: {group.nextSession}
                                                    </span>
                                                </div>
                                                <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition text-sm">
                                                    Join Group
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Peer Reviews */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BookOpen className="text-blue-600" size={24} />
                                Peer Code Reviews
                            </h2>
                            <p className="text-gray-600 mb-4">
                                Share your workflows and get feedback from the community
                            </p>
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                                <Plus size={32} className="mx-auto text-gray-400 mb-2" />
                                <p className="text-gray-600 mb-4">Submit your workflow for review</p>
                                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                    Submit Workflow
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Find a Mentor */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Star className="text-yellow-500" size={20} />
                                Featured Mentors
                            </h3>
                            <div className="space-y-3">
                                {mentors.map((mentor, i) => (
                                    <div key={i} className="p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 bg-gradient-to-br from-accent-violet to-accent-cyan rounded-full flex items-center justify-center text-white font-bold">
                                                {mentor.name.charAt(0)}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-900">{mentor.name}</p>
                                                <p className="text-xs text-gray-500">{mentor.specialty}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">{mentor.sessions} sessions</span>
                                            <div className="flex items-center gap-1">
                                                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                                <span className="font-medium">{mentor.rating}</span>
                                            </div>
                                        </div>
                                        <button className="w-full mt-3 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm">
                                            Request Session
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Collaborative Learning */}
                        <div className="bg-gradient-to-br from-accent-violet to-accent-cyan text-white rounded-xl p-6">
                            <h3 className="font-bold text-lg mb-2">Collaborative Learning</h3>
                            <p className="text-sm opacity-90 mb-4">
                                Work on projects together in real-time
                            </p>
                            <button className="w-full py-2 bg-white text-accent-violet rounded-lg hover:bg-opacity-90 transition font-medium">
                                Start Collaboration
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialLearningPage;
