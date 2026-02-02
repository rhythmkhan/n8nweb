import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Calendar, CheckCircle, Layers, PlugZap, ShieldCheck, Sparkles, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const featurePillars = [
  {
    title: 'Unified workspace',
    description: 'Bring people ops, IT requests, and finance approvals into one coordinated hub.',
    Icon: Layers
  },
  {
    title: 'Automation you trust',
    description: 'Build workflows with guardrails, approvals, and human-in-the-loop checks.',
    Icon: Zap
  },
  {
    title: 'People intelligence',
    description: 'Track engagement, performance, and growth signals with live dashboards.',
    Icon: BarChart3
  },
  {
    title: 'Connected teams',
    description: 'Keep every department aligned with shared timelines and handoffs.',
    Icon: Users
  },
  {
    title: 'Calendar aware',
    description: 'Coordinate onboarding, time off, and project milestones in one timeline.',
    Icon: Calendar
  },
  {
    title: 'Compliance ready',
    description: 'Stay audit-ready with policy automation and role-based controls.',
    Icon: ShieldCheck
  }
];

const FeaturesPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Platform Features</span>
            <BlurText
              text="Features built for modern operations"
              className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Design workflows, automate handoffs, and see the full employee lifecycle in one living system.
              The N8N BD keeps every team working from the same source of truth.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/book-demo"
                className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all hover:scale-[1.02]"
              >
                Book a demo
              </Link>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                See pricing
              </button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
              {['Guided setup in days', 'No-code workflows', 'Realtime insights'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-accent-violet" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-text-secondary uppercase tracking-[0.2em]">Workflow Pulse</div>
              <div className="text-xs font-semibold text-text-secondary bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                Live
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Onboarding', value: '12 in progress', tone: 'bg-[#6A46FF]' },
                { label: 'IT requests', value: '8 queued', tone: 'bg-[#2CB8E8]' },
                { label: 'Approvals', value: '5 awaiting review', tone: 'bg-[#F3C04A]' }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between bg-[#F9F9F9] rounded-2xl px-4 py-3 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${item.tone}`} />
                    <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  </div>
                  <span className="text-xs font-medium text-text-secondary">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { value: '98%', label: 'Automation' },
                { value: '24h', label: 'Avg. cycle' },
                { value: '42', label: 'Live flows' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white px-3 py-4 text-center">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-text-secondary text-sm font-semibold uppercase tracking-[0.2em]">
            <Sparkles size={16} className="text-accent-violet" />
            Core capabilities
          </div>
          <BlurText
            text="Everything you need to run the business, in one place."
            className="mt-4 text-[30px] sm:text-[42px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featurePillars.map(({ title, description, Icon }) => (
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

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="bg-white rounded-[32px] border border-border p-8 shadow-sm">
            <div className="flex items-center gap-3 text-sm font-semibold text-text-secondary uppercase tracking-[0.2em] mb-6">
              <PlugZap size={16} className="text-accent-cyan" />
              Automation layers
            </div>
            <div className="space-y-4">
              {[
                'Create smart intake forms that route requests automatically.',
                'Trigger multi-step approvals with context and escalation rules.',
                'Sync updates across tools without losing audit trails.'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-accent-violet" />
                  <p className="text-sm text-text-secondary leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <BlurText
              text="Automation that adapts as you scale."
              className="text-[28px] sm:text-[36px] font-extrabold text-text-primary"
            />
            <p className="text-text-secondary leading-relaxed">
              Configure once, then continuously refine as your org grows. The N8N BD keeps workflows
              transparent so teams can move faster without sacrificing control.
            </p>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
              Explore automation playbooks
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Ready to explore every feature?</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Get a guided walkthrough tailored to your teams, workflows, and growth goals.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all">
            Schedule a walkthrough
          </button>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
