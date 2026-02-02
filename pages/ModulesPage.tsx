import React from 'react';
import { motion } from 'framer-motion';
import { Blocks, Calendar, FileText, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import BlurText from '../components/BlurText';

const modules = [
  {
    title: 'Onboarding',
    description: 'Automate new hire workflows, equipment, and training checklists.',
    Icon: Users
  },
  {
    title: 'Time off',
    description: 'Manage leave policies and approvals with shared calendars.',
    Icon: Calendar
  },
  {
    title: 'Policies',
    description: 'Centralize policies, acknowledgements, and audit trails.',
    Icon: FileText
  },
  {
    title: 'Engagement',
    description: 'Capture pulse surveys and action plans in one place.',
    Icon: HeartHandshake
  },
  {
    title: 'Compliance',
    description: 'Keep global teams aligned with built-in controls.',
    Icon: ShieldCheck
  },
  {
    title: 'Workflows',
    description: 'Design approval chains and automate handoffs.',
    Icon: Blocks
  }
];

const ModulesPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,192,74,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Modules</span>
            <BlurText
              text="Pick the modules your team needs now."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Mix and match modules to build the right people ops stack. Everything connects, so your data
              flows across teams without extra tools.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Explore modules
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Talk to an expert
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Module bundle</div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Core HR', value: 'People data + org charts' },
                { label: 'Automation', value: 'No-code workflow builder' },
                { label: 'Insights', value: 'Reports and analytics' }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between bg-[#F9F9F9] rounded-2xl px-4 py-3 border border-gray-100">
                  <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  <span className="text-xs font-medium text-text-secondary">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '12', label: 'Modules' },
                { value: '3', label: 'Bundles' },
                { value: '1', label: 'Unified UI' }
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
          <BlurText
            text="Core modules"
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(({ title, description, Icon }) => (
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
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Build your stack</div>
            <h3 className="text-2xl md:text-3xl font-bold">Create a module mix that fits your team.</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Start with core HR, then add modules as your organization grows.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all">
            Build my stack
          </button>
        </div>
      </section>
    </div>
  );
};

export default ModulesPage;
