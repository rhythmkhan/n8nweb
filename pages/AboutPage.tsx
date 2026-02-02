import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';

const valueCards = [
  {
    title: 'Human-first systems',
    description: 'We design workflows that feel natural for teams, not just checkboxes.',
    Icon: HeartHandshake
  },
  {
    title: 'Focused execution',
    description: 'We ship fast, learn, and iterate with clarity on what matters most.',
    Icon: Target
  },
  {
    title: 'Global collaboration',
    description: 'Distributed teams and customers across regions, united by shared standards.',
    Icon: Globe
  }
];

const AboutPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,192,74,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">About</span>
            <BlurText
              text="We build the operating layer for people teams."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              The N8N BD unifies people operations so teams can focus on culture, growth, and impact.
              We believe the best workplaces are powered by thoughtful systems.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Meet the team
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Read our story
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Company snapshot</div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '2019', label: 'Founded' },
                { value: '40+', label: 'Countries' },
                { value: '500+', label: 'Customers' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {['People ops platform', 'Remote-first team', 'Customer-led roadmap'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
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
            Our values
          </div>
          <BlurText
            text="Guided by people, powered by systems."
            className="mt-4 text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {valueCards.map(({ title, description, Icon }) => (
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
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Demo</div>
            <h3 className="text-2xl md:text-3xl font-bold">See The N8N BD in action.</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Get a guided walkthrough tailored to your people ops workflows and reporting needs.
            </p>
          </div>
          <Link
            to="/book-demo"
            className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all"
          >
            Book a demo
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <Users size={16} className="text-accent-cyan" />
              Culture
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Join the team shaping the future of people ops.</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              We are hiring across engineering, product, and customer experience. Help us build the operating
              system for modern teams.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
            View open roles
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
