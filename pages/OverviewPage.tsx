import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const overviewHighlights = [
  {
    title: 'Unified ops view',
    description: 'See onboarding, payroll, and engagement updates in one workspace.',
    Icon: Layers
  },
  {
    title: 'Live insights',
    description: 'Spot trends across teams with real-time dashboards and alerts.',
    Icon: BarChart3
  },
  {
    title: 'Secure by default',
    description: 'Enterprise-grade controls keep sensitive people data protected.',
    Icon: ShieldCheck
  }
];

const OverviewPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Overview</span>
            <BlurText
              text="A single workspace for every people workflow."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              The N8N BD brings HR, IT, and finance workflows together so teams can move faster with
              shared data, consistent approvals, and real-time visibility.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Start a demo
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                View platform tour
              </button>
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
              Workspace snapshot
              <Sparkles size={16} className="text-accent-violet" />
            </div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Onboarding', value: '18 active flows' },
                { label: 'Approvals', value: '6 awaiting review' },
                { label: 'Engagement', value: '92% healthy' }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between bg-[#F9F9F9] rounded-2xl px-4 py-3 border border-gray-100">
                  <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  <span className="text-xs font-medium text-text-secondary">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '45', label: 'Teams' },
                { value: '12', label: 'Regions' },
                { value: '3.4k', label: 'Employees' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Users size={16} className="text-accent-violet" />
            Platform highlights
          </div>
          <BlurText
            text="Everything teams need to stay aligned."
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {overviewHighlights.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="bg-white rounded-[28px] border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F9F9F9] border border-gray-100 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Ready for a guided walkthrough?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              See how The N8N BD connects your teams and automates every people workflow.
            </p>
          </div>
          <Link
            to="/book-demo"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors"
          >
            Book a demo
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OverviewPage;
