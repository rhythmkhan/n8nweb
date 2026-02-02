import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const supportOptions = [
  {
    title: 'Help center',
    detail: 'Browse guides, troubleshooting steps, and FAQs.',
    action: 'Open help center',
  },
  {
    title: 'Contact support',
    detail: 'Submit a ticket for billing or technical questions.',
    action: 'Create ticket',
  },
  {
    title: 'Status updates',
    detail: 'Track incidents and planned maintenance windows.',
    action: 'View status',
  },
];

const SupportPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Support</p>
          <BlurText
            text="Support center"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Get help with onboarding, billing, and troubleshooting your n8n workspace.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {supportOptions.map((option) => (
            <motion.article
              key={option.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <h2 className="text-lg font-semibold text-text-primary">{option.title}</h2>
              <p className="mt-2 text-sm text-text-secondary">{option.detail}</p>
              <button
                type="button"
                className="mt-4 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
              >
                {option.action}
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
