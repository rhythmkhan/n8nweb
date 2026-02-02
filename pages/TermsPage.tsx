import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ScrollText, ShieldCheck } from 'lucide-react';
import BlurText from '../components/BlurText';

const termsSections = [
  {
    title: 'Account responsibilities',
    description: 'Keep credentials secure, assign proper roles, and ensure authorized use.'
  },
  {
    title: 'Acceptable use',
    description: 'Use the platform responsibly and avoid harmful or unlawful activity.'
  },
  {
    title: 'Billing & renewals',
    description: 'Plans renew automatically unless canceled under your agreement.'
  },
  {
    title: 'Intellectual property',
    description: 'We own the platform; you own your data and content.'
  },
  {
    title: 'Service changes',
    description: 'We may update features while maintaining core functionality.'
  },
  {
    title: 'Termination',
    description: 'You can terminate any time; data export options remain available.'
  }
];

const TermsPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,192,74,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Legal</span>
            <BlurText
              text="Terms of service"
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              These terms define how The N8N BD is provided to you. This summary highlights the key points.
            </p>
            <div className="text-sm text-text-secondary">
              Effective date: March 20, 2024
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Key highlights</div>
            <div className="mt-6 space-y-3">
              {['Clear data ownership', 'Transparent billing', 'Fair use policies'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '30 days', label: 'Notice' },
                { value: '99.9%', label: 'Target' },
                { value: '24/7', label: 'Support' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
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
            <ScrollText size={16} className="text-accent-violet" />
            Summary
          </div>
          <BlurText
            text="What the terms cover"
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {termsSections.map((section) => (
              <div
                key={section.title}
                className="bg-white rounded-[28px] border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-text-primary mb-2">{section.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#0F0F10] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              <Scale size={16} />
              Legal
            </div>
            <h3 className="text-2xl md:text-3xl font-bold">Need the full legal terms?</h3>
            <p className="text-sm md:text-base text-white/70 max-w-xl">
              Contact us for the complete agreement, addenda, and enterprise clauses.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/80 transition-colors">
            <ShieldCheck size={16} />
            Request full terms
          </button>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
