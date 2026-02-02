import React from 'react';
import { motion } from 'framer-motion';
import { Building2, FingerprintPattern, Globe, LifeBuoy, Server, ShieldCheck } from 'lucide-react';
import BlurText from '../components/BlurText';

const enterprisePillars = [
  {
    title: 'SSO + SCIM',
    description: 'Provision and deprovision users automatically with enterprise identity providers.',
    Icon: ShieldCheck
  },
  {
    title: 'Dedicated environments',
    description: 'Isolated tenants with regional data residency options for global teams.',
    Icon: Server
  },
  {
    title: 'Advanced permissions',
    description: 'Granular roles, custom policies, and approval layers across every workflow.',
    Icon: FingerprintPattern
  },
  {
    title: 'Global readiness',
    description: 'Multi-region availability and localized compliance support for scale.',
    Icon: Globe
  },
  {
    title: 'Enterprise support',
    description: 'Named success managers and 24/7 incident response when it matters most.',
    Icon: LifeBuoy
  },
  {
    title: 'Procurement ready',
    description: 'Security reviews, legal support, and flexible procurement workflows.',
    Icon: Building2
  }
];

const EnterprisePage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
          <div className="absolute -bottom-32 left-10 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Enterprise</span>
            <BlurText
              text="Enterprise-ready operations for modern teams."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              The N8N BD scales with your org. From governance and security to global deployment, we
              deliver the control and reliability enterprises demand.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Talk to enterprise sales
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Download security pack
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
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Enterprise readiness</div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '99.99%', label: 'Uptime SLA' },
                { value: 'SOC 2', label: 'Controls' },
                { value: '24/7', label: 'Support' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {['Dedicated success team', 'Custom security reviews', 'Enterprise onboarding'].map((item) => (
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
          <BlurText
            text="Enterprise capabilities built in."
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {enterprisePillars.map(({ title, description, Icon }) => (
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
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-[#0F0F10] to-[#2C2E39] rounded-[36px] px-8 py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Launch with confidence.</h3>
            <p className="text-sm md:text-base text-white/75 max-w-xl">
              Work with our enterprise team to configure security, governance, and rollout plans that
              align with your internal policies.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all">
            Request enterprise demo
          </button>
        </div>
      </section>
    </div>
  );
};

export default EnterprisePage;
