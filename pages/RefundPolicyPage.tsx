import React from 'react';
import { motion } from 'framer-motion';
import { CircleCheck, Mail, Scroll } from 'lucide-react';
import BlurText from '../components/BlurText';

const refundRules = [
  {
    title: 'Trial & monthly plans',
    description: 'Cancel within 14 days of first payment for a full refund.'
  },
  {
    title: 'Annual plans',
    description: 'Prorated refunds are available within 30 days of renewal.'
  },
  {
    title: 'Enterprise contracts',
    description: 'Refund terms follow your signed agreement and statement of work.'
  }
];

const RefundPolicyPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Legal</span>
            <BlurText
              text="Refund Policy"
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              We want you to feel confident choosing The N8N BD. Here is how refunds work across plans.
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Refund highlights</div>
            <div className="mt-6 space-y-3">
              {['14-day grace period', 'Prorated annual refunds', 'Fast response times'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '48h', label: 'Response' },
                { value: '14 days', label: 'Window' },
                { value: '30 days', label: 'Annual' }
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
            <Scroll size={16} className="text-accent-violet" />
            Policy details
          </div>
          <BlurText
            text="How refunds work"
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {refundRules.map((rule) => (
              <div
                key={rule.title}
                className="bg-white rounded-[28px] border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-text-primary mb-2">{rule.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Need help with a refund?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Share your invoice ID and account email. We will review your request within two business days.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
            <CircleCheck size={16} />
            Start a refund request
          </button>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24 -mt-16">
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Support</div>
            <h3 className="text-2xl md:text-3xl font-bold">Questions about billing?</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Our billing team can clarify invoices, downgrades, and refunds.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/80 transition-colors">
            <Mail size={16} />
            Contact billing
          </button>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicyPage;
