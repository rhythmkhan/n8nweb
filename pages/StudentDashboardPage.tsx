import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Clock, TrendingUp, Play, CheckCircle, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../components/AuthContext';
import { supabase } from '../lib/supabaseClient';

interface Course {
    id: string;
    title: string;
    progress: number;
    totalLessons: number;
    completedLessons: number;
    thumbnail: string;
    nextLesson: string;
}

const StudentDashboardPage: React.FC = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState<Course[]>([
        {
            id: '1',
            title: 'n8n Fundamentals',
            progress: 65,
            totalLessons: 20,
            completedLessons: 13,
            thumbnail: '/course-1.jpg',
            nextLesson: 'Lesson 14: Advanced Triggers'
        },
        {
            id: '2',
            title: 'Building Automations',
            progress: 30,
            totalLessons: 15,
            completedLessons: 5,
            thumbnail: '/course-2.jpg',
            nextLesson: 'Lesson 6: HTTP Requests'
        }
    ]);

    const stats = {
        totalCourses: 5,
        completed: 2,
        inProgress: 2,
        certificates: 2,
        totalHours: 45,
        streak: 7
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.email?.split('@')[0]}! 👋</h1>
                    <p className="text-white/80">Continue your n8n learning journey</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    {[
                        { label: 'Courses', value: stats.totalCourses, icon: BookOpen, color: 'text-blue-600' },
                        { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'text-green-600' },
                        { label: 'In Progress', value: stats.inProgress, icon: Play, color: 'text-purple-600' },
                        { label: 'Certificates', value: stats.certificates, icon: Award, color: 'text-yellow-600' },
                        { label: 'Hours', value: stats.totalHours, icon: Clock, color: 'text-orange-600' },
                        { label: 'Day Streak', value: stats.streak, icon: TrendingUp, color: 'text-pink-600' }
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-4"
                        >
                            <stat.icon className={`${stat.color} mb-2`} size={20} />
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <p className="text-xs text-gray-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Continue Learning */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Continue Learning</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {courses.map((course) => (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
                            >
                                <div className="h-40 bg-gradient-to-br from-accent-violet to-accent-cyan"></div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                                    <p className="text-sm text-gray-600 mb-4">
                                        {course.completedLessons}/{course.totalLessons} lessons completed
                                    </p>

                                    {/* Progress Bar */}
                                    <div className="mb-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-700">Progress</span>
                                            <span className="text-sm font-bold text-accent-violet">{course.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-accent-violet to-accent-cyan h-2 rounded-full transition-all"
                                                style={{ width: `${course.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">{course.nextLesson}</span>
                                        <Link
                                            to={`/course/${course.id}`}
                                            className="px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition text-sm"
                                        >
                                            Continue
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Achievements */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Achievements</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { title: 'First Workflow', icon: '🎯', unlocked: true },
                            { title: '7 Day Streak', icon: '🔥', unlocked: true },
                            { title: 'Course Completed', icon: '🏆', unlocked: true },
                            { title: 'Expert Level', icon: '⭐', unlocked: false }
                        ].map((achievement, i) => (
                            <div
                                key={i}
                                className={`p-4 rounded-lg border text-center ${achievement.unlocked
                                        ? 'border-accent-violet bg-purple-50'
                                        : 'border-gray-200 bg-gray-50 opacity-50'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{achievement.icon}</div>
                                <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                                {!achievement.unlocked && (
                                    <Lock className="mx-auto mt-2 text-gray-400" size={16} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboardPage;
