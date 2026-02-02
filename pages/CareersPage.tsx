import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, HeartHandshake, Rocket, Sparkles, UsersRound } from 'lucide-react';
import BlurText from '../components/BlurText';

const perks = [
  {
    title: 'Remote-first',
    description: 'Work from anywhere with regional hubs for optional collaboration.',
    Icon: UsersRound
  },
  {
    title: 'Growth support',
    description: 'Annual learning budgets and mentorship for every team member.',
    Icon: Rocket
  },
  {
    title: 'Health and wellness',
    description: 'Comprehensive benefits, flexible time off, and recharge weeks.',
    Icon: HeartHandshake
  }
];

const roles = [
  { title: 'Senior Product Designer', team: 'Design', location: 'Remote - EMEA' },
  { title: 'Staff Backend Engineer', team: 'Engineering', location: 'Remote - Americas' },
  { title: 'Customer Success Lead', team: 'Customer', location: 'Remote - APAC' },
  { title: 'People Operations Manager', team: 'People', location: 'Remote - Global' }
];

const CareersPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.18),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Careers</span>
            <BlurText
              text="Build the future of people operations with us."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              We are a distributed team building a unified platform for modern HR teams. Help us create
              products that feel human, smart, and delightful.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                View open roles
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Life at The N8N BD
              </button>
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
              Hiring priorities
              <Briefcase size={16} className="text-accent-violet" />
            </div>
            <div className="mt-6 space-y-3">
              {['Product design & research', 'Platform engineering', 'Customer operations'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '25+', label: 'Countries' },
                { value: '4.8', label: 'Glassdoor' },
                { value: '90%', label: 'Remote' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Sparkles size={16} className="text-accent-violet" />
            Benefits
          </div>
          <BlurText
            text="Support that helps you do your best work."
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map(({ title, description, Icon }) => (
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

      <section className="px-4 sm:px-6 pb-10 md:pb-12">
        <div className="mx-auto max-w-6xl">
          <BlurText
            text="Open roles"
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-8 grid gap-4">
            {roles.map((role) => (
              <div
                key={role.title}
                className="bg-white rounded-[24px] border border-border px-6 py-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{role.title}</h3>
                  <p className="text-sm text-text-secondary">{role.team} • {role.location}</p>
                </div>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
                  Apply now
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Demo</div>
            <h3 className="text-2xl md:text-3xl font-bold">See the platform behind the careers hub.</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Explore how The N8N BD streamlines hiring, onboarding, and employee engagement.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all">
            Schedule a demo
          </button>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
