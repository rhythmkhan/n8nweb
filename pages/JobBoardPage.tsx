import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Building } from 'lucide-react';
import { motion } from 'framer-motion';

const JobBoardPage: React.FC = () => {
    const [jobType, setJobType] = useState('all');

    const jobs = [
        {
            id: 1,
            title: 'Senior n8n Automation Engineer',
            company: 'Tech Solutions BD',
            location: 'Dhaka, Bangladesh',
            type: 'full-time',
            salary: '60K-80K BDT/month',
            posted: '2 days ago',
            logo: '🏢'
        },
        {
            id: 2,
            title: 'Freelance Workflow Developer',
            company: 'Digital Agency',
            location: 'Remote',
            type: 'contract',
            salary: '৳500-1000/hour',
            posted: '1 week ago',
            logo: '💼'
        },
        {
            id: 3,
            title: 'n8n Integration Specialist',
            company: 'StartupX',
            location: 'Chittagong',
            type: 'part-time',
            salary: '৳30K-40K/month',
            posted: '3 days ago',
            logo: '🚀'
        }
    ];

    const filtered = jobType === 'all' ? jobs : jobs.filter(j => j.type === jobType);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold mb-4">n8n Job Board</h1>
                    <p className="text-xl opacity-90 mb-8">Find n8n automation jobs or hire experts</p>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-white text-accent-violet rounded-lg hover:bg-opacity-90 transition font-medium">
                            Browse Jobs
                        </button>
                        <button className="px-6 py-3 bg-white/20 backdrop-blur text-white rounded-lg hover:bg-white/30 transition font-medium">
                            Post a Job
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Filters */}
                <div className="flex gap-3 mb-8">
                    {[
                        { id: 'all', label: 'All Jobs' },
                        { id: 'full-time', label: 'Full Time' },
                        { id: 'part-time', label: 'Part Time' },
                        { id: 'contract', label: 'Contract' }
                    ].map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setJobType(type.id)}
                            className={`px-4 py-2 rounded-lg transition ${jobType === type.id
                                    ? 'bg-accent-violet text-white'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-accent-violet'
                                }`}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>

                {/* Job Listings */}
                <div className="space-y-4">
                    {filtered.map((job, i) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition"
                        >
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{job.logo}</div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                                        <span className="flex items-center gap-1">
                                            <Building size={14} />
                                            {job.company}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {job.location}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <DollarSign size={14} />
                                            {job.salary}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} />
                                            {job.posted}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${job.type === 'full-time' ? 'bg-green-100 text-green-700' :
                                                job.type === 'part-time' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-purple-100 text-purple-700'
                                            }`}>
                                            {job.type}
                                        </span>
                                    </div>
                                </div>
                                <button className="px-6 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default JobBoardPage;
