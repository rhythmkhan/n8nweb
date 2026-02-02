import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const settingsGroups = [
  {
    title: 'Workspace preferences',
    items: ['Default timezone', 'Working hours', 'Notification cadence'],
  },
  {
    title: 'Security and access',
    items: ['SSO configuration', 'API keys', 'Role management'],
  },
  {
    title: 'Billing',
    items: ['Plan details', 'Payment method', 'Invoices'],
  },
];

const SettingsPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Settings</p>
          <BlurText
            text="Workspace settings"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Configure workspace preferences, security, and billing for your n8n team.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {settingsGroups.map((group) => (
            <motion.article
              key={group.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <h2 className="text-lg font-semibold text-text-primary">{group.title}</h2>
              <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-violet/60" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-4 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
              >
                Manage
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
