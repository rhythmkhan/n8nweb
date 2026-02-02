import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const templates = [
  {
    title: 'Slack approvals',
    category: 'Operations',
    description: 'Route approval requests from forms to Slack with escalation rules.',
    usage: '2,140 runs',
  },
  {
    title: 'Payroll sync',
    category: 'Finance',
    description: 'Sync payroll changes from HRIS to accounting with alerts.',
    usage: '1,320 runs',
  },
  {
    title: 'Onboarding checklist',
    category: 'People ops',
    description: 'Auto-create onboarding tasks and notify managers instantly.',
    usage: '3,905 runs',
  },
  {
    title: 'Customer health pulse',
    category: 'CS',
    description: 'Aggregate NPS + usage data and send weekly health digests.',
    usage: '980 runs',
  },
  {
    title: 'Lead handoff',
    category: 'Sales',
    description: 'Move qualified leads from forms to CRM with follow-up tasks.',
    usage: '4,220 runs',
  },
  {
    title: 'Incident alerting',
    category: 'Engineering',
    description: 'Send incidents to on-call and create postmortem templates.',
    usage: '760 runs',
  },
];

const templateFaqItems = [
  {
    question: 'Are these templates tailored for Bangladesh teams?',
    answer: 'Yes. The templates include Bangladesh-ready use cases and workflows.',
  },
  {
    question: 'Do you provide Bangla support?',
    answer: 'Yes. Bangla support and WhatsApp updates are available.',
  },
  {
    question: 'Are template packs priced in BDT?',
    answer: 'Yes. Template packs are available with BDT pricing.',
  },
  {
    question: 'Can we customize the templates?',
    answer: 'Yes. Each template can be customized for your tools and workflows.',
  },
];

const TemplatesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filteredTemplates = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return templates;
    return templates.filter((item) => {
      const haystack = `${item.title} ${item.category} ${item.description}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: templateFaqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Bangladesh library</p>
            <BlurText
              text="n8n workflow templates for Bangladesh"
              tag="h1"
              className="text-3xl font-bold text-text-primary sm:text-4xl"
            />
            <p className="max-w-2xl text-base text-text-secondary">
              Explore ready-made workflows tuned for people ops, finance, and team operations. Duplicate a
              template to jumpstart your automations.
            </p>
            <p className="text-sm text-text-secondary">
              Bangla support • WhatsApp updates • BDT pricing for template packs
            </p>
          </div>
          <div className="w-full max-w-sm">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              Search template
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path
                      d="M11 19a8 8 0 100-16 8 8 0 000 16z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 21l-4.35-4.35"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <input
                  type="search"
                  placeholder="Search templates"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full rounded-full border border-border bg-white/90 py-2 pl-9 pr-4 text-sm text-text-primary shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
                />
              </div>
            </label>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredTemplates.map((item) => (
            <motion.article
              key={item.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-text-primary">{item.title}</h2>
                  <p className="text-sm text-text-secondary">{item.description}</p>
                </div>
                <span className="rounded-full bg-[#F3F1FF] px-3 py-1 text-xs font-semibold text-text-primary">
                  {item.category}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
                <span>{item.usage}</span>
                <button
                  type="button"
                  className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
                >
                  Use template
                </button>
              </div>
            </motion.article>
          ))}
          {!filteredTemplates.length && (
            <div className="rounded-2xl border border-dashed border-border bg-white/70 p-6 text-sm text-text-secondary">
              No templates match your search.
            </div>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
            <div className="text-sm font-semibold text-text-primary">Bangladesh use cases</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                { title: 'Dhaka customer support', detail: 'Ticket intake, SLA routing, and escalation alerts.' },
                { title: 'Chattogram logistics', detail: 'Shipment status sync with automated notifications.' },
                { title: 'Retail ops', detail: 'Inventory alerts and sales reconciliation flows.' },
                { title: 'HR onboarding', detail: 'Automated checklist and training follow-ups.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-white p-4">
                  <div className="text-sm font-semibold text-text-primary">{item.title}</div>
                  <p className="mt-2 text-xs text-text-secondary">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
            <div className="text-sm font-semibold text-text-primary">Template packs (BDT)</div>
            <div className="mt-3 space-y-3 text-sm text-text-secondary">
              {[
                { title: 'Starter pack', price: 'BDT 900', detail: '10 templates + setup guide.' },
                { title: 'Growth pack', price: 'BDT 2,500', detail: '30 templates + audits.' },
                { title: 'Team pack', price: 'BDT 6,500', detail: 'Full library + workshops.' },
              ].map((pack) => (
                <div key={pack.title} className="rounded-2xl border border-border bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-text-primary">{pack.title}</span>
                    <span className="text-sm font-semibold text-text-primary">{pack.price}</span>
                  </div>
                  <p className="mt-2 text-xs text-text-secondary">{pack.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-text-primary">FAQ</h2>
        <div className="space-y-3">
          {templateFaqItems.map((item) => (
            <div key={item.question} className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm">
              <div className="text-sm font-semibold text-text-primary">{item.question}</div>
              <p className="mt-2 text-sm text-text-secondary">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
};

export default TemplatesPage;
