import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import BlurText from '../components/BlurText';

const plans = [
  {
    name: 'Starter',
    price: '$39',
    cadence: 'per user / month',
    description: 'For early-stage teams launching people ops.',
    features: ['Core HR workspace', '3 automated workflows', 'Email support'],
    highlight: false
  },
  {
    name: 'Growth',
    price: '$79',
    cadence: 'per user / month',
    description: 'For scaling teams needing deeper automation.',
    features: ['Unlimited workflows', 'Advanced analytics', 'Priority support'],
    highlight: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'annual contracts',
    description: 'For large orgs with security and compliance needs.',
    features: ['Dedicated success team', 'SSO + SCIM', 'Custom SLAs'],
    highlight: false
  }
];

const PricingPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Pricing</span>
          <BlurText
            text="Pricing that scales with your team."
            className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
          />
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Start with the essentials, then unlock advanced automation and enterprise-grade governance
            as you grow.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`rounded-[32px] border p-6 md:p-8 shadow-sm flex flex-col gap-6 ${
                plan.highlight ? 'border-accent-violet bg-white shadow-soft' : 'border-border bg-white'
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>
                  {plan.highlight && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-violet bg-[#F3F0FF] px-3 py-1 rounded-full">
                      Most popular
                    </span>
                  )}
                </div>
                <div className="text-3xl font-extrabold text-text-primary">{plan.price}</div>
                <div className="text-xs text-text-secondary uppercase tracking-[0.2em]">{plan.cadence}</div>
                <p className="text-sm text-text-secondary">{plan.description}</p>
              </div>
              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle size={16} className="text-accent-violet" />
                    {feature}
                  </div>
                ))}
              </div>
              <button
                className={`w-full rounded-full py-3 text-sm font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-accent-violet text-white hover:shadow-glow'
                    : 'border border-border text-text-primary hover:bg-gray-50'
                }`}
              >
                {plan.name === 'Enterprise' ? 'Contact sales' : 'Start free trial'}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <Sparkles size={16} className="text-accent-violet" />
              Pricing help
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Need a tailored quote?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              We will align pricing with your workflows, security requirements, and support needs.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
            Talk to sales
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
