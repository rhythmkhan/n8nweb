import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle, Clock, Headset, Sparkles, Users, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const demoHighlights = [
  'Live tour of the people ops workspace',
  'Workflow automation tailored to your team',
  'Security & compliance walkthrough'
];

const demoSteps = [
  {
    title: 'Pick a time',
    description: 'Choose a 30-minute slot that fits your schedule.',
    Icon: Calendar
  },
  {
    title: 'Meet the team',
    description: 'See workflows live with a product specialist.',
    Icon: Video
  },
  {
    title: 'Get a plan',
    description: 'Leave with a rollout plan and ROI snapshot.',
    Icon: Sparkles
  }
];

const BookDemoPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-0 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.2),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Book a demo</span>
            <BlurText
              text="See how The N8N BD powers modern people ops."
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Walk through the platform with a specialist. We will tailor the demo to your workflows,
              integrations, and reporting needs.
            </p>
            <div className="flex flex-wrap gap-3">
              {['30-minute walkthrough', 'Custom workflow plan', 'Live Q&A'].map((item) => (
                <span key={item} className="px-4 py-2 rounded-full border border-border bg-white text-xs font-semibold text-text-primary">
                  {item}
                </span>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {demoHighlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <CheckCircle size={16} className="text-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <Clock size={16} className="text-accent-violet" />
              Average response time under 1 business day.
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-text-primary">Schedule your demo</h2>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
                30 min
              </span>
            </div>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Full name
                  <input
                    type="text"
                    placeholder="Alex Johnson"
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Work email
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  />
                </label>
              </div>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Company
                <input
                  type="text"
                  placeholder="Company name"
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Team size
                  <select
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  >
                    <option>1-25</option>
                    <option>26-100</option>
                    <option>101-500</option>
                    <option>500+</option>
                  </select>
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Role
                  <select
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  >
                    <option>HR / People</option>
                    <option>Operations</option>
                    <option>IT / Security</option>
                    <option>Finance</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Preferred date
                  <input
                    type="date"
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Time zone
                  <input
                    type="text"
                    placeholder="GMT+6"
                    className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  />
                </label>
              </div>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                What should we focus on?
                <textarea
                  rows={3}
                  placeholder="Onboarding, approvals, analytics, integrations..."
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base py-3 hover:shadow-glow transition-all"
              >
                Book my demo
              </button>
            </form>
            <p className="mt-4 text-xs text-text-secondary">
              By submitting, you agree to our <Link to="/terms" className="text-text-primary hover:text-accent-violet">Terms</Link> and{' '}
              <Link to="/privacy" className="text-text-primary hover:text-accent-violet">Privacy Policy</Link>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Users size={16} className="text-accent-violet" />
            What to expect
          </div>
          <BlurText
            text="Your demo experience"
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {demoSteps.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="bg-white rounded-[28px] border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F9F9F9] border border-gray-100 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#0F0F10] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              <Headset size={16} />
              Concierge support
            </div>
            <h3 className="text-2xl md:text-3xl font-bold">Prefer a self-guided tour?</h3>
            <p className="text-sm md:text-base text-white/70 max-w-xl">
              Start a free trial or explore the templates while you wait for your demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/sign-up" className="px-5 py-3 rounded-full bg-white text-text-primary font-semibold text-sm hover:shadow-lg transition-all">
              Start free trial
            </Link>
            <Link
              to="/n8n-workflow-templates"
              className="px-5 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Explore templates
              <ArrowRight size={16} className="inline-block ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookDemoPage;
