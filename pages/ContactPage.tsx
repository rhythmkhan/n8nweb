import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import BlurText from '../components/BlurText';

const contactCards = [
  {
    title: 'Email us',
    detail: 'hello@n8nbd.com',
    Icon: Mail
  },
  {
    title: 'Call sales',
    detail: '+1 (415) 555-0198',
    Icon: Phone
  },
  {
    title: 'Visit HQ',
    detail: 'San Francisco, CA',
    Icon: MapPin
  }
];

const ContactPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Contact</span>
            <BlurText
              text="We are here to help your team move faster."
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Reach out for demos, support, or partnership opportunities. We respond within one business day.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {contactCards.map(({ title, detail, Icon }) => (
                <div key={title} className="bg-white rounded-[24px] border border-border p-4 shadow-sm">
                  <div className="w-10 h-10 rounded-2xl bg-[#F9F9F9] border border-gray-100 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
                  <p className="text-xs text-text-secondary mt-1">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h3 className="text-xl font-bold text-text-primary mb-2">Send us a message</h3>
            <p className="text-sm text-text-secondary mb-6">
              Tell us about your team and what you are looking to build.
            </p>
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Name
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
                  placeholder="Acme Inc."
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Message
                <textarea
                  rows={4}
                  placeholder="Tell us about your needs..."
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base py-3 hover:shadow-glow transition-all"
              >
                Send message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Demo</div>
            <h3 className="text-2xl md:text-3xl font-bold">Prefer a live walkthrough?</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Schedule a 20-minute demo with our team to map your current processes.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all">
            Request a demo
          </button>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
