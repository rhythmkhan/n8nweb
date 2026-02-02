import React from 'react';
import { motion } from 'framer-motion';
import { CloudCheck, Eye, FileCheck, KeyRound, Lock, Shield, ShieldCheck } from 'lucide-react';
import BlurText from '../components/BlurText';

const securityPillars = [
  {
    title: 'Encryption everywhere',
    description: 'Data is encrypted in transit and at rest with modern cryptography.',
    Icon: Lock
  },
  {
    title: 'Access control',
    description: 'Granular roles, conditional access, and approval chains for sensitive actions.',
    Icon: KeyRound
  },
  {
    title: 'Continuous monitoring',
    description: 'Real-time alerts and anomaly detection keep you ahead of risk.',
    Icon: Eye
  },
  {
    title: 'Resilient infrastructure',
    description: 'Redundant systems and automated backups maintain availability.',
    Icon: CloudCheck
  },
  {
    title: 'Audit-ready logs',
    description: 'Every action is traceable with exportable audit trails.',
    Icon: FileCheck
  },
  {
    title: 'Privacy by design',
    description: 'Data minimization and policy controls baked into every workflow.',
    Icon: Shield
  }
];

const SecurityPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-0 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Security</span>
            <BlurText
              text="Security that scales with every workflow."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              The N8N BD protects your people data with layered controls, resilient infrastructure,
              and audit-ready visibility. Security is built in, not bolted on.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                View security overview
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Request trust center access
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Security posture</div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '24/7', label: 'Monitoring' },
                { value: '0', label: 'Data loss' },
                { value: '100%', label: 'Encrypted' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {['Incident response playbooks', 'Dedicated security team', 'Quarterly pen tests'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <BlurText
            text="Security pillars"
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {securityPillars.map(({ title, description, Icon }) => (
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
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-text-secondary uppercase tracking-[0.2em]">
              <ShieldCheck size={16} className="text-accent-violet" />
              Compliance ready
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Build trust with every audit.</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Streamline reviews with centralized policies, evidence collection, and continuous
              control monitoring across teams.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {['SOC 2 Type II', 'ISO 27001', 'GDPR', 'HIPAA-ready'].map((badge) => (
              <span key={badge} className="px-4 py-2 rounded-full bg-white border border-gray-100 text-sm font-semibold text-text-primary">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SecurityPage;
