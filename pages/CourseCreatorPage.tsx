import React, { useState } from 'react';
import { Plus, Upload, Video, FileText, Settings, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCreatorPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const [courseData, setCourseData] = useState({
        title: '',
        description: '',
        category: '',
        level: 'beginner',
        price: 0,
        thumbnail: ''
    });

    const [lessons, setLessons] = useState<any[]>([]);

    const addLesson = () => {
        setLessons([...lessons, {
            id: Date.now(),
            title: '',
            type: 'video',
            content: '',
            duration: 0
        }]);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-3xl font-bold text-gray-900">Create New Course</h1>
                    <p className="mt-1 text-sm text-gray-500">Share your knowledge with students worldwide</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="flex items-center justify-between max-w-2xl mx-auto">
                        {[
                            { num: 1, label: 'Basic Info' },
                            { num: 2, label: 'Content' },
                            { num: 3, label: 'Pricing' },
                            { num: 4, label: 'Publish' }
                        ].map((s, i) => (
                            <div key={i} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s.num ? 'bg-accent-violet text-white' : 'bg-gray-200 text-gray-600'
                                    }`}>
                                    {s.num}
                                </div>
                                <span className="ml-2 text-sm font-medium text-gray-700">{s.label}</span>
                                {i < 3 && <div className="w-16 h-0.5 bg-gray-300 mx-4"></div>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step 1: Basic Info */}
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Information</h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Course Title</label>
                                <input
                                    type="text"
                                    value={courseData.title}
                                    onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                                    placeholder="e.g., Complete n8n Automation Course"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                <textarea
                                    rows={4}
                                    value={courseData.description}
                                    onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                                    placeholder="What will students learn?"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                    <select
                                        value={courseData.category}
                                        onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                    >
                                        <option value="">Select category</option>
                                        <option value="automation">Automation</option>
                                        <option value="api">API Integration</option>
                                        <option value="workflows">Workflows</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                                    <select
                                        value={courseData.level}
                                        onChange={(e) => setCourseData({ ...courseData, level: e.target.value })}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Thumbnail</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                    <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                                    <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
                                    <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => setStep(2)}
                                className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium"
                            >
                                Next: Add Content →
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Step 2: Content */}
                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-200 p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>

                        <div className="space-y-4 mb-6">
                            {lessons.map((lesson, i) => (
                                <div key={lesson.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 bg-accent-violet text-white rounded-full flex items-center justify-center font-bold text-sm">
                                            {i + 1}
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Lesson title"
                                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                                        />
                                        <select className="border border-gray-300 rounded-lg px-3 py-2">
                                            <option value="video">Video</option>
                                            <option value="text">Text</option>
                                            <option value="quiz">Quiz</option>
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={addLesson}
                            className="w-full py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-accent-violet hover:bg-purple-50 transition flex items-center justify-center gap-2 text-gray-600 hover:text-accent-violet"
                        >
                            <Plus size={20} />
                            Add Lesson
                        </button>

                        <div className="mt-8 flex justify-between">
                            <button
                                onClick={() => setStep(1)}
                                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                            >
                                ← Back
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium"
                            >
                                Next: Pricing →
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Pricing */}
                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Pricing</h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Course Price (BDT)</label>
                                <input
                                    type="number"
                                    value={courseData.price}
                                    onChange={(e) => setCourseData({ ...courseData, price: parseInt(e.target.value) })}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                                <p className="text-sm text-gray-500 mt-1">Set to 0 for free course</p>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                onClick={() => setStep(2)}
                                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                            >
                                ← Back
                            </button>
                            <button
                                onClick={() => setStep(4)}
                                className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium"
                            >
                                Review & Publish →
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Step 4: Publish */}
                {step === 4 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">🎉 Course Ready!</h2>

                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                            <h3 className="font-bold text-green-900 mb-2">{courseData.title || 'Your Course'}</h3>
                            <p className="text-sm text-green-700 mb-4">{courseData.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full">{courseData.level}</span>
                                <span>{lessons.length} lessons</span>
                                <span>৳{courseData.price}</span>
                            </div>
                        </div>

                        <div className="space-y-3 mb-8">
                            <button className="w-full py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition font-medium flex items-center justify-center gap-2">
                                <Eye size={20} />
                                Preview Course
                            </button>
                            <button className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium">
                                Publish Course 🚀
                            </button>
                        </div>

                        <button
                            onClick={() => setStep(3)}
                            className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                        >
                            ← Back to Edit
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default CourseCreatorPage;
