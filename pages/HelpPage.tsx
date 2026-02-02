import React from 'react';
import BlurText from '../components/BlurText';

const HelpPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] rounded-[28px] border border-border/70 bg-white/75 px-4 sm:px-6 pb-14 md:pb-16 pt-24 shadow-soft backdrop-blur md:pt-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Support</p>
          <BlurText text="Help Center" tag="h1" className="text-3xl font-bold text-text-primary sm:text-4xl" />
          <p className="max-w-2xl text-base text-text-secondary">
            Browse guides, troubleshooting steps, and account FAQs tailored for your workflows.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="text-sm font-semibold text-text-primary">Popular help topics</div>
          <ul className="mt-3 space-y-2 text-sm text-text-secondary">
            <li>Getting started with your n8n instance</li>
            <li>Connecting your API key securely</li>
            <li>Understanding workflow metrics</li>
            <li>Managing billing and invoices</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
