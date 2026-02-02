import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';
import { CourseSchema, SEOMeta } from '../components/seo';


const courses = [
  {
    title: 'Getting started with n8n',
    level: 'Beginner',
    duration: '35 mins',
    summary: 'Build your first workflow, connect core services, and learn how triggers work.',
  },
  {
    title: 'Approvals and human-in-the-loop',
    level: 'Intermediate',
    duration: '48 mins',
    summary: 'Design approval paths, pause/resume jobs, and notify the right teammates.',
  },
  {
    title: 'Secure automations at scale',
    level: 'Advanced',
    duration: '55 mins',
    summary: 'Secrets management, run-time best practices, and monitoring production flows.',
  },
];

const CoursePage: React.FC = () => {
  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      {/* SEO */}
      <SEOMeta
        title="n8n Courses - Learn Workflow Automation in Bangla"
        description="Master n8n workflow automation with our comprehensive courses. From beginner to advanced, learn in Bangla with hands-on projects and certification."
        keywords="n8n course, automation training, n8n certification, workflow automation course, Bangla n8n tutorial"
        url="https://yourwebsite.com/course"
      />

      <CourseSchema
        name="n8n Workflow Automation Course"
        description="Complete n8n automation training from beginner to advanced. Learn workflow automation, integrations, and best practices."
        price="5000"
        priceCurrency="BDT"
        courseMode="blended"
        duration="P6W"
      />

      <div className="mx-auto flex max-w-5xl flex-col gap-10">

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Learning</p>
          <BlurText
            text="Course library"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Deepen your n8n skills with curated lessons. Start where you are, move at your pace,
            and keep every workflow compliant and reliable.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <motion.article
              key={course.title}
              className="rounded-2xl border border-border bg-white/80 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-text-primary">{course.title}</h2>
                  <p className="text-sm text-text-secondary">{course.summary}</p>
                </div>
                <span className="rounded-full bg-[#F3F1FF] px-3 py-1 text-xs font-semibold text-text-primary">
                  {course.level}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
                <span>{course.duration}</span>
                <button
                  type="button"
                  className="rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-glow"
                >
                  Start lesson
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePage;
