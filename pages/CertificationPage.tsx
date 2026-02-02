import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, CheckCircle, FileText, ShieldCheck } from 'lucide-react';
import BlurText from '../components/BlurText';
import { CourseSchema, SEOMeta } from '../components/seo';


const tracks = [
  {
    title: 'Prep materials',
    description: 'Structured lessons and notes to build your foundation.',
    icon: <BookOpen size={18} className="text-accent-violet" />,
  },
  {
    title: 'Hands-on labs',
    description: 'Practice with real workflows, triggers, and error handling.',
    icon: <FileText size={18} className="text-accent-violet" />,
  },
  {
    title: 'Certification exam',
    description: 'Timed assessment that validates practical n8n skills.',
    icon: <ShieldCheck size={18} className="text-accent-violet" />,
  },
  {
    title: 'Share your badge',
    description: 'Add your credential to LinkedIn and team profiles.',
    icon: <CheckCircle size={18} className="text-accent-violet" />,
  },
];

const CertificationPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* SEO */}
      <SEOMeta
        title="n8n Certification - Get Verified as Automation Expert | Bangladesh"
        description="Earn your n8n certification and prove your workflow automation expertise. Online proctored exam with 75% passing score. Recognized credential for Bangladesh professionals."
        keywords="n8n certification, automation certification, workflow automation certificate, n8n exam"
        url="https://yourwebsite.com/certification"
      />

      <CourseSchema
        name="n8n Certification Program"
        description="Official n8n certification exam validating your skills in workflow automation, integrations, and best practices."
        url="https://yourwebsite.com/certification"
        courseMode="online"
        duration="P3M"
      />

      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">

        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,192,74,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Certification</span>
            <BlurText
              text="Prove your n8n expertise with a verified credential."
              className="text-[36px] font-extrabold leading-[1.05] text-text-primary sm:text-[48px] lg:text-[60px]"
            />
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Earn a certification that highlights your ability to design, secure, and scale automation workflows.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow sm:text-base">
                Start certification
              </button>
              <button className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-gray-50 sm:text-base">
                Download syllabus
              </button>
            </div>
          </div>

          <motion.div
            className="rounded-[32px] border border-border bg-white p-6 shadow-soft md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Exam overview</div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Format', value: 'Online + proctored' },
                { label: 'Duration', value: '90 minutes' },
                { label: 'Passing score', value: '75%' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3"
                >
                  <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  <span className="text-xs font-medium text-text-secondary">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '2', label: 'Attempts' },
                { value: '12', label: 'Modules' },
                { value: '24h', label: 'Results' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-wide text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Calendar size={16} className="text-accent-violet" />
            Certification path
          </div>
          <BlurText
            text="Everything you need to get certified."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((track) => (
              <div
                key={track.title}
                className="rounded-[28px] border border-border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-100 bg-[#F9F9F9]">
                  {track.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary">{track.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{track.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-[36px] bg-[#0F0F10] px-8 py-12 text-white lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              <ShieldCheck size={16} />
              Certification support
            </div>
            <h3 className="text-2xl font-bold md:text-3xl">Need help preparing your team?</h3>
            <p className="max-w-xl text-sm text-white/70 md:text-base">
              We can run guided workshops and readiness checks before the exam.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-white/80">
            Talk to us
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default CertificationPage;
