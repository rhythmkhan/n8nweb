import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const reports = [
  {
    title: 'Workflow adoption',
    detail: 'Track how teams are activating automation recipes.',
  },
  {
    title: 'Run-time performance',
    detail: 'Monitor average execution time and SLA compliance.',
  },
  {
    title: 'Approval throughput',
    detail: 'Measure queue time and completion rates per team.',
  },
  {
    title: 'Incident response',
    detail: 'Audit failed runs and remediation timelines.',
  },
];

const ProgressionReportsPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Insights</p>
          <BlurText
            text="Progression and reports"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Stay on top of automation impact with clear, shareable reporting.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {reports.map((report) => (
            <motion.article
              key={report.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <h2 className="text-lg font-semibold text-text-primary">{report.title}</h2>
              <p className="mt-2 text-sm text-text-secondary">{report.detail}</p>
              <button
                type="button"
                className="mt-4 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
              >
                View report
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressionReportsPage;
