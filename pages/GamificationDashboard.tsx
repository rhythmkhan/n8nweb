import React from 'react';
import { Trophy, Star, Flame, Target, Award, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const GamificationDashboard: React.FC = () => {
    const userStats = {
        level: 12,
        xp: 3450,
        xpToNext: 5000,
        streak: 15,
        totalPoints: 12450,
        rank: 'Advanced Automator'
    };

    const achievements = [
        { id: 1, name: 'First Workflow', icon: '🎯', unlocked: true, xp: 100 },
        { id: 2, name: 'Week Warrior', icon: '🔥', unlocked: true, xp: 200 },
        { id: 3, name: 'API Master', icon: '🌐', unlocked: true, xp: 300 },
        { id: 4, name: 'Community Helper', icon: '🤝', unlocked: false, xp: 500 },
        { id: 5, name: 'Workflow Wizard', icon: '🧙', unlocked: false, xp: 1000 }
    ];

    const challenges = [
        { title: 'Daily Challenge', desc: 'Create an email automation', reward: 50, time: '23h left' },
        { title: 'Weekly Quest', desc: 'Complete 5 workflows', reward: 250, time: '5d left' },
        { title: 'Community Challenge', desc: 'Help 3 users in forum', reward: 100, time: '2d left' }
    ];

    const leaderboard = [
        { rank: 1, name: 'Karim Ahmed', points: 25000, avatar: 'K' },
        { rank: 2, name: 'Nadia Islam', points: 22500, avatar: 'N' },
        { rank: 3, name: 'You', points: 12450, avatar: 'Y', highlight: true },
        { rank: 4, name: 'Rifa Hassan', points: 11200, avatar: 'R' },
        { rank: 5, name: 'Arif Khan', points: 10800, avatar: 'A' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Level {userStats.level}</h1>
                            <p className="text-xl opacity-90">{userStats.rank}</p>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center gap-2 justify-end mb-2">
                                <Flame className="text-yellow-300" size={24} />
                                <span className="text-2xl font-bold">{userStats.streak} Day Streak!</span>
                            </div>
                            <p className="opacity-80">Total XP: {userStats.totalPoints.toLocaleString()}</p>
                        </div>
                    </div>

                    {/* XP Progress */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm opacity-90">Progress to Level {userStats.level + 1}</span>
                            <span className="text-sm font-bold">{userStats.xp}/{userStats.xpToNext} XP</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-3">
                            <div
                                className="bg-white h-3 rounded-full transition-all"
                                style={{ width: `${(userStats.xp / userStats.xpToNext) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Daily Challenges */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Target className="text-accent-violet" size={24} />
                                Active Challenges
                            </h2>
                            <div className="space-y-3">
                                {challenges.map((challenge, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg hover:shadow-md transition"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                                                <p className="text-sm text-gray-600 mt-1">{challenge.desc}</p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="text-sm text-accent-violet font-medium">
                                                        +{challenge.reward} XP
                                                    </span>
                                                    <span className="text-sm text-gray-500">{challenge.time}</span>
                                                </div>
                                            </div>
                                            <button className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition text-sm">
                                                Start
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Award className="text-yellow-500" size={24} />
                                Achievements
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {achievements.map((achievement) => (
                                    <motion.div
                                        key={achievement.id}
                                        whileHover={{ scale: 1.05 }}
                                        className={`p-4 rounded-xl border-2 text-center transition ${achievement.unlocked
                                                ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300'
                                                : 'bg-gray-50 border-gray-200 opacity-50'
                                            }`}
                                    >
                                        <div className="text-4xl mb-2">{achievement.icon}</div>
                                        <p className="font-medium text-gray-900 text-sm">{achievement.name}</p>
                                        <p className="text-xs text-gray-600 mt-1">+{achievement.xp} XP</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Stats */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Your Stats</h3>
                            <div className="space-y-3">
                                {[
                                    { label: 'Workflows Created', value: 47, icon: Zap, color: 'text-blue-600' },
                                    { label: 'Courses Completed', value: 8, icon: Star, color: 'text-yellow-600' },
                                    { label: 'Forum Replies', value: 23, icon: Trophy, color: 'text-purple-600' }
                                ].map((stat, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <stat.icon className={stat.color} size={20} />
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-600">{stat.label}</p>
                                            <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Leaderboard */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Trophy className="text-yellow-500" size={20} />
                                Leaderboard
                            </h3>
                            <div className="space-y-2">
                                {leaderboard.map((user) => (
                                    <div
                                        key={user.rank}
                                        className={`flex items-center gap-3 p-3 rounded-lg ${user.highlight ? 'bg-accent-violet/10 border-2 border-accent-violet' : 'bg-gray-50'
                                            }`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${user.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                                                user.rank === 2 ? 'bg-gray-300 text-gray-700' :
                                                    user.rank === 3 ? 'bg-orange-400 text-orange-900' :
                                                        'bg-gray-200 text-gray-600'
                                            }`}>
                                            {user.rank}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.points.toLocaleString()} XP</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GamificationDashboard;
