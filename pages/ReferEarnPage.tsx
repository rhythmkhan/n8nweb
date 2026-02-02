import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const stats = [
  { label: 'Referrals sent', value: '12' },
  { label: 'Converted teams', value: '4' },
  { label: 'Credits earned', value: '$480' },
];

const steps = [
  {
    title: 'Share your link',
    detail: 'Invite teams that would benefit from automating people ops workflows.',
  },
  {
    title: 'We handle onboarding',
    detail: 'Every referral receives a guided setup session and onboarding checklist.',
  },
  {
    title: 'Earn credits',
    detail: 'Credits are applied to your next invoice after activation.',
  },
];

const perks = [
  {
    title: '15% recurring credit',
    detail: 'Earn credit for the first 12 months of each activated referral.',
  },
  {
    title: 'Co-marketing support',
    detail: 'Access decks, emails, and social assets aligned to n8n BD.',
  },
  {
    title: 'Priority enablement',
    detail: 'Dedicated onboarding support for teams you refer.',
  },
];

const ReferEarnPage: React.FC = () => {
  return (
    <div className="flex min-h-full flex-col px-6 pb-16 pt-10">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Advocates</p>
          <BlurText
            text="Refer and earn"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Share n8n with your network and earn credits as new teams activate.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <motion.article
              key={stat.label}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">{stat.label}</div>
              <div className="mt-3 text-2xl font-semibold text-text-primary">{stat.value}</div>
            </motion.article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-border bg-white/85 p-6 shadow-sm backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-text-primary">How it works</h2>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Steps</span>
            </div>
            <div className="mt-4 space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1FF] text-xs font-semibold text-text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary">{step.title}</div>
                    <div className="mt-1 text-sm text-text-secondary">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white/85 p-6 shadow-sm backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-text-primary">Program highlights</h2>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Benefits</span>
            </div>
            <div className="mt-4 space-y-4">
              {perks.map((perk) => (
                <div key={perk.title} className="rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
                  <div className="text-sm font-semibold text-text-primary">{perk.title}</div>
                  <div className="mt-1 text-sm text-text-secondary">{perk.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white/85 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">Your referral link</h2>
              <p className="text-sm text-text-secondary">Share this link with your community.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
              >
                Download kit
              </button>
              <button
                type="button"
                className="rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-glow"
              >
                Copy link
              </button>
            </div>
          </div>
          <div className="mt-4 rounded-full border border-border bg-white px-4 py-2 text-sm text-text-secondary">
            https://n8n.bd/ref/peopleops
          </div>
          <div className="mt-3 text-xs text-text-secondary">
            Credits are applied after the referred team completes activation.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferEarnPage;
