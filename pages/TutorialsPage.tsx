import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Layers, PlayCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const tutorials = [
  {
    title: 'n8n basics in Bangla',
    level: 'Beginner',
    duration: '30 mins',
    summary: 'Build your first workflow, triggers, and nodes in a simple guided path.',
  },
  {
    title: 'API automation workflows',
    level: 'Intermediate',
    duration: '45 mins',
    summary: 'Connect REST APIs, handle auth, and ship reliable automations.',
  },
  {
    title: 'Slack + Google Sheets ops',
    level: 'Intermediate',
    duration: '35 mins',
    summary: 'Collect requests and route them with approvals and logging.',
  },
  {
    title: 'Production monitoring playbook',
    level: 'Advanced',
    duration: '50 mins',
    summary: 'Alerting, retries, and health checks for mission-critical flows.',
  },
];

const tutorialFaqItems = [
  {
    question: 'Are these tutorials in Bangla?',
    answer: 'Yes. The tutorials are designed for Bangladesh learners with Bangla guidance.',
  },
  {
    question: 'Do you offer BDT pricing?',
    answer: 'Yes. We provide BDT pricing for paid tutorial packs and team plans.',
  },
  {
    question: 'How do I get updates?',
    answer: 'You can receive new tutorial updates through WhatsApp notifications.',
  },
  {
    question: 'Can my team learn together?',
    answer: 'Yes. Team plans include shared access and guided workshops.',
  },
];

const TutorialPage: React.FC = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tutorialFaqItems.map((item) => ({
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
          <div className="absolute -top-28 right-8 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.2),transparent_70%)]" />
          <div className="absolute -bottom-32 left-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Tutorials</span>
            <BlurText
              text="Step-by-step n8n tutorials for Bangladesh teams in Bangla."
              className="text-[36px] font-extrabold leading-[1.05] text-text-primary sm:text-[48px] lg:text-[60px]"
            />
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Learn core automation skills with short, focused lessons, Bangla support, and WhatsApp updates.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/sign-up"
                className="rounded-full bg-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow sm:text-base"
              >
                Start learning
              </Link>
              <Link
                to="/course"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-gray-50 sm:text-base"
              >
                View courses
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Bangladesh highlights</div>
            <div className="mt-6 space-y-4">
              {[
                {
                  title: 'Hands-on walkthroughs',
                  description: 'Follow along with real automation examples and datasets.',
                  icon: <PlayCircle size={16} className="text-accent-violet" />,
                },
                {
                  title: 'Reusable templates',
                  description: 'Clone workflows and customize them for your team.',
                  icon: <Layers size={16} className="text-accent-violet" />,
                },
                {
                  title: 'Bangla support',
                  description: 'Bangla walkthroughs with WhatsApp updates for new tutorials.',
                  icon: <Sparkles size={16} className="text-accent-violet" />,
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

      <section className="px-4 sm:px-6 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Sparkles size={16} className="text-accent-violet" />
            Bangladesh pricing
          </div>
          <BlurText
            text="BDT pricing for Bangladesh learners."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { title: 'Starter pack', price: 'BDT 0', detail: 'Free beginner lessons in Bangla.' },
              { title: 'Pro track', price: 'BDT 1,500', detail: 'Advanced tutorials + templates pack.' },
              { title: 'Team plan', price: 'BDT 4,500', detail: 'Team access + workshop support.' },
            ].map((tier) => (
              <div key={tier.title} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-text-primary">{tier.title}</div>
                <div className="mt-2 text-2xl font-bold text-text-primary">{tier.price}</div>
                <p className="mt-2 text-sm text-text-secondary">{tier.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <BookOpen size={16} className="text-accent-violet" />
            Playlist
          </div>
          <BlurText
            text="Pick a Bangladesh-ready tutorial and start building."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {tutorials.map((tutorial) => (
              <motion.article
                key={tutorial.title}
                className="rounded-[28px] border border-border bg-white p-6 shadow-sm transition hover:shadow-md"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold text-text-primary">{tutorial.title}</h2>
                    <p className="text-sm text-text-secondary">{tutorial.summary}</p>
                  </div>
                  <span className="rounded-full bg-[#F3F1FF] px-3 py-1 text-xs font-semibold text-text-primary">
                    {tutorial.level}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
                  <span className="inline-flex items-center gap-2">
                    <Clock size={14} />
                    {tutorial.duration}
                  </span>
                  <button
                    type="button"
                    className="rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-glow"
                  >
                    Start tutorial
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] border border-border bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-text-primary">Bangladesh case studies</div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                { title: 'Dhaka HR team', detail: 'Onboarding automations reduced manual follow-ups.' },
                { title: 'Sylhet SaaS ops', detail: 'Support triage workflows moved to n8n.' },
                { title: 'Retail admin', detail: 'Inventory updates synced with automated alerts.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-white/85 p-4">
                  <div className="text-sm font-semibold text-text-primary">{item.title}</div>
                  <p className="mt-2 text-sm text-text-secondary">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mt-8 text-2xl font-bold text-text-primary">FAQ</h2>
          <div className="mt-6 space-y-3">
            {tutorialFaqItems.map((item) => (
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

export default TutorialPage;
