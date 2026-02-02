import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Gauge, Globe, Lock, Server, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const hostingPlans = [
  {
    name: 'Starter',
    price: 'BDT 4,900',
    cadence: 'per month',
    description: 'For pilots and small teams in Bangladesh that need reliable uptime.',
    features: ['1 workspace', 'Up to 10k runs per month', 'Bangla support', 'Daily backups'],
  },
  {
    name: 'Growth',
    price: 'BDT 12,900',
    cadence: 'per month',
    description: 'For scaling teams that need higher throughput and SLA coverage.',
    features: ['5 workspaces', 'Up to 100k runs per month', 'WhatsApp support', 'Hourly backups'],
  },
  {
    name: 'Enterprise',
    price: 'Custom BDT',
    cadence: 'annual',
    description: 'For regulated teams with custom SLAs, regions, and governance.',
    features: ['Unlimited workspaces', 'Dedicated cluster', 'SLA + SSO', 'Custom retention'],
  },
];

const hostingHighlights = [
  {
    title: 'Bangladesh-ready regions',
    description: 'Run in Singapore or India regions for low latency to Bangladesh.',
    icon: <Globe size={18} className="text-accent-violet" />,
  },
  {
    title: 'Secure by default',
    description: 'Encryption at rest and in transit with strict access controls.',
    icon: <Lock size={18} className="text-accent-violet" />,
  },
  {
    title: 'Performance tuning',
    description: 'Autoscaling workers keep high-volume workflows fast.',
    icon: <Gauge size={18} className="text-accent-violet" />,
  },
];

const hostingFaqItems = [
  {
    question: 'Is managed n8n hosting available in Bangladesh?',
    answer: 'Yes. We provide managed n8n hosting for Bangladesh teams with local guidance.',
  },
  {
    question: 'Is pricing available in BDT?',
    answer: 'Yes. All plans display BDT pricing with monthly and custom options.',
  },
  {
    question: 'Which server region is best for Bangladesh?',
    answer: 'We recommend Singapore or India regions for low latency to Bangladesh.',
  },
  {
    question: 'Do you offer WhatsApp and Bangla support?',
    answer: 'Yes. Bangla support is available, and WhatsApp is supported during business hours.',
  },
  {
    question: 'What SLA is included?',
    answer: 'Our standard SLA is 99.9% uptime with monitoring and incident response.',
  },
];

const HostingPage: React.FC = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hostingFaqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-28 right-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.2),transparent_70%)]" />
          <div className="absolute -bottom-24 left-6 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Hosting</span>
            <BlurText
              text="Managed n8n hosting in Bangladesh for teams that need speed and reliability."
              className="text-[36px] font-extrabold leading-[1.05] text-text-primary sm:text-[48px] lg:text-[60px]"
            />
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              We handle infrastructure, updates, and monitoring with Bangla support, BDT pricing, and Bangladesh-first guidance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/book-demo"
                className="rounded-full bg-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow sm:text-base"
              >
                Book a demo
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-gray-50 sm:text-base"
              >
                Talk to sales
              </Link>
            </div>
          </div>

          <motion.div
            className="rounded-[32px] border border-border bg-white p-6 shadow-soft md:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              Bangladesh hosting highlights
            </div>
            <div className="mt-6 space-y-4">
              {hostingHighlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                    {item.icon}
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm text-text-secondary">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-gray-100 bg-white px-4 py-4 text-sm text-text-secondary">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Support & SLA</div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span>Bangla support</span>
                  <span className="text-text-primary font-semibold">Yes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>WhatsApp support</span>
                  <span className="text-text-primary font-semibold">Business hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Uptime SLA</span>
                  <span className="text-text-primary font-semibold">99.9%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Server size={16} className="text-accent-violet" />
            Plans
          </div>
          <BlurText
            text="Flexible plans for every automation team."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {hostingPlans.map((plan) => (
              <div
                key={plan.name}
                className="rounded-[28px] border border-border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="text-sm font-semibold text-text-secondary">{plan.name}</div>
                <div className="mt-3 text-3xl font-bold text-text-primary">{plan.price}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-text-secondary">{plan.cadence}</div>
                <p className="mt-4 text-sm text-text-secondary">{plan.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-secondary">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent-violet" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <ShieldCheck size={16} className="text-accent-violet" />
            Bangladesh case studies
          </div>
          <BlurText
            text="Local teams in Bangladesh using managed n8n."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Dhaka fintech ops',
                description: 'Automated KYC checks and alerts with secure workflows.',
              },
              {
                title: 'Chattogram logistics',
                description: 'Reduced manual shipment updates with real-time automations.',
              },
              {
                title: 'Retail marketplaces',
                description: 'Unified order sync across channels with audit trails.',
              },
            ].map((study) => (
              <div key={study.title} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-text-primary">{study.title}</div>
                <p className="mt-2 text-sm text-text-secondary">{study.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-[36px] bg-[#0F0F10] px-8 py-12 text-white lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              <Cloud size={16} />
              Reliability
            </div>
            <h3 className="text-2xl font-bold md:text-3xl">99.9% uptime and Bangladesh-first monitoring.</h3>
            <p className="max-w-xl text-sm text-white/70 md:text-base">
              Our managed hosting keeps your workflows fast, secure, and always available.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-white/80">
            <ShieldCheck size={16} />
            View uptime status
          </button>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mt-8 text-2xl font-bold text-text-primary">FAQ</h2>
          <div className="mt-6 space-y-3">
            {hostingFaqItems.map((item) => (
              <div key={item.question} className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm">
                <div className="text-sm font-semibold text-text-primary">{item.question}</div>
                <p className="mt-2 text-sm text-text-secondary">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>
    </div>
  );
};

export default HostingPage;
