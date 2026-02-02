import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle, ShieldCheck, Zap } from 'lucide-react';
import BlurText from '../components/BlurText';

const faqs = [
  {
    question: 'How do I connect my n8n instance?',
    answer:
      'Open Settings, add your n8n base URL, then paste your API key. We validate the connection and pull live workflow stats.',
  },
  {
    question: 'Can I rotate my API key without downtime?',
    answer:
      'Yes. Add the new key, confirm it works, then revoke the old key in n8n. We cache metrics so your dashboard stays online.',
  },
  {
    question: 'What data is stored in this dashboard?',
    answer:
      'We store metadata needed for reporting, including workflow names, run counts, and health signals. Secrets stay in your n8n instance.',
  },
  {
    question: 'How often does sync run?',
    answer:
      'Sync runs every 5 minutes by default. You can trigger a manual sync from the dashboard if needed.',
  },
  {
    question: 'Do you support multiple workspaces?',
    answer:
      'Yes. You can connect multiple instances and switch contexts from the dashboard.',
  },
  {
    question: 'Where can I get help fast?',
    answer:
      'Use the Support page for priority tickets or check System Status for live updates.',
  },
];

const faqTags = ['Getting started', 'Security', 'Billing', 'Sync', 'Troubleshooting'];

const FaqPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">FAQ</span>
            <BlurText
              text="Answers for your most common n8n questions."
              className="text-[36px] font-extrabold leading-[1.05] text-text-primary sm:text-[48px] lg:text-[60px]"
            />
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Quick explanations on setup, security, and analytics so your team can launch faster.
            </p>
            <div className="flex flex-wrap gap-3">
              {faqTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            className="rounded-[32px] border border-border bg-white p-6 shadow-soft md:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Quick answers</div>
            <div className="mt-6 space-y-4">
              {[
                {
                  title: 'Setup takes minutes',
                  description: 'Connect with a base URL and API key. No agents required.',
                  icon: <Zap size={16} className="text-accent-violet" />,
                },
                {
                  title: 'Security-first syncing',
                  description: 'Only metadata is stored. Secrets stay in your n8n instance.',
                  icon: <ShieldCheck size={16} className="text-accent-violet" />,
                },
                {
                  title: 'Help when you need it',
                  description: 'Support responses within a few hours on business days.',
                  icon: <HelpCircle size={16} className="text-accent-violet" />,
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                    {item.icon}
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm text-text-secondary">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-[24px] border border-border bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-text-primary">
                  <span>{item.question}</span>
                  <ChevronDown className="h-4 w-4 text-text-secondary transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;
