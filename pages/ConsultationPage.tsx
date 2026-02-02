import React from 'react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const consultationAreas = [
  {
    title: 'Workflow review',
    description: 'Audit existing automations, identify bottlenecks, and improve reliability.',
  },
  {
    title: 'Architecture planning',
    description: 'Design scalable n8n setups with the right security and data flow patterns.',
  },
  {
    title: 'Launch support',
    description: 'Prepare rollout checklists, monitoring, and team enablement plans.',
  },
  {
    title: 'Template guidance',
    description: 'Pick the right templates and adapt them to your specific use cases.',
  },
];

const consultationFaqItems = [
  {
    question: 'Is consultation available in Bangladesh?',
    answer: 'Yes. We offer consultation tailored for Bangladesh teams with Bangla support.',
  },
  {
    question: 'Is pricing in BDT?',
    answer: 'Yes. All consultation packages are listed in BDT.',
  },
  {
    question: 'Can we consult over WhatsApp?',
    answer: 'Yes. WhatsApp is available for scheduling and updates.',
  },
  {
    question: 'What should we prepare before the session?',
    answer: 'Bring your workflow goals, tool list, and any compliance requirements.',
  },
];

const ConsultationPage: React.FC = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: consultationFaqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-[70vh] rounded-[28px] border border-border/70 bg-white/75 px-4 sm:px-6 pb-14 md:pb-16 pt-24 shadow-soft backdrop-blur md:pt-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Support</p>
          <BlurText
            text="Automation consultation in Bangladesh"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Book a 1:1 session to review workflows, improve performance, and plan your next automation rollout.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/book-demo"
              className="rounded-full bg-accent-violet px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow"
            >
              Book a consultation
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text-primary transition hover:bg-gray-50"
            >
              WhatsApp & support
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {consultationAreas.map((area) => (
            <div key={area.title} className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
              <div className="text-sm font-semibold text-text-primary">{area.title}</div>
              <p className="mt-2 text-sm text-text-secondary">{area.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="text-sm font-semibold text-text-primary">Bangladesh pricing (BDT)</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              { title: 'Discovery call', price: 'BDT 1,500', detail: '45 minutes, goal mapping.' },
              { title: 'Process audit', price: 'BDT 7,500', detail: 'Workflow review + action plan.' },
              { title: 'Team workshop', price: 'BDT 15,000', detail: 'Onsite or remote training.' },
            ].map((tier) => (
              <div key={tier.title} className="rounded-2xl border border-border bg-white p-4">
                <div className="text-sm font-semibold text-text-primary">{tier.title}</div>
                <div className="mt-2 text-lg font-bold text-text-primary">{tier.price}</div>
                <p className="mt-2 text-xs text-text-secondary">{tier.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="text-sm font-semibold text-text-primary">What to prepare</div>
          <ul className="mt-3 space-y-2 text-sm text-text-secondary">
            <li>Current workflow goals and pain points</li>
            <li>List of integrations and data sources</li>
            <li>Security or compliance requirements</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="text-sm font-semibold text-text-primary">Bangladesh case studies</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm text-text-secondary">
            {[
              { title: 'Dhaka fintech', detail: 'Streamlined approval workflows and audit trails.' },
              { title: 'Chattogram exports', detail: 'Reduced reporting delays with automated syncs.' },
              { title: 'SME services', detail: 'Centralized support intake with SLA tracking.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-white p-4">
                <div className="text-sm font-semibold text-text-primary">{item.title}</div>
                <p className="mt-2 text-xs text-text-secondary">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <h2 className="mt-6 text-2xl font-bold text-text-primary">FAQ</h2>
          <div className="mt-4 space-y-3">
            {consultationFaqItems.map((item) => (
              <div key={item.question} className="rounded-2xl border border-border bg-white p-4">
                <div className="text-sm font-semibold text-text-primary">{item.question}</div>
                <p className="mt-2 text-sm text-text-secondary">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
};

export default ConsultationPage;
