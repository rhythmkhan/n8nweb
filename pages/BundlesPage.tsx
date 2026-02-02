import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Layers, Sparkles } from 'lucide-react';
import BlurText from '../components/BlurText';
import { CourseSchema, SEOMeta } from '../components/seo';


const bundles = [
  {
    name: 'Starter bundle',
    price: '$119',
    cadence: 'one-time',
    description: 'Launch essential automations with a guided learning path.',
    features: ['Core workflows', 'Templates pack', 'Beginner labs'],
  },
  {
    name: 'Growth bundle',
    price: '$249',
    cadence: 'one-time',
    description: 'Scale operations with advanced workflows and approvals.',
    features: ['Advanced templates', 'Approvals playbook', 'Analytics dashboards'],
    highlight: true,
  },
  {
    name: 'Team bundle',
    price: 'Custom',
    cadence: 'team pricing',
    description: 'For teams that need shared workspaces and guided enablement.',
    features: ['Team workshops', 'Custom workflows', 'Priority support'],
  },
];

const BundlesPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* SEO */}
      <SEOMeta
        title="n8n Training Bundles - Complete Automation Packages | Bangladesh"
        description="All-in-one n8n training bundles combining courses, templates, and labs. Perfect packages for individuals and teams to learn workflow automation in Bangladesh."
        keywords="n8n bundle, automation package, n8n training bundle, workflow automation course bundle"
        url="https://yourwebsite.com/bundles"
      />

      <CourseSchema
        name="n8n Training Bundle Pack"
        description="Complete n8n automation training bundles with courses, templates, and hands-on labs for all skill levels."
        price="249"
        priceCurrency="USD"
        courseMode="online"
        duration="P12W"
      />

      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">

        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Bundles</span>
            <BlurText
              text="All-in-one bundles to learn, launch, and scale."
              className="text-[36px] font-extrabold leading-[1.05] text-text-primary sm:text-[48px] lg:text-[60px]"
            />
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Combine courses, templates, and labs into a single package built for your automation goals.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow sm:text-base">
                Explore bundles
              </button>
              <button className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-gray-50 sm:text-base">
                Talk to sales
              </button>
            </div>
          </div>

          <motion.div
            className="rounded-[32px] border border-border bg-white p-6 shadow-soft md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Bundle snapshot</div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Courses', value: '8 guided lessons' },
                { label: 'Templates', value: '24 ready-to-use flows' },
                { label: 'Labs', value: '12 hands-on projects' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3"
                >
                  <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  <span className="text-xs font-medium text-text-secondary">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '3', label: 'Bundles' },
                { value: '96', label: 'Hours' },
                { value: '100%', label: 'Self-paced' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-wide text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
            <Layers size={16} className="text-accent-violet" />
            Bundle lineup
          </div>
          <BlurText
            text="Pick the bundle that fits your pace."
            className="mt-4 text-[28px] font-extrabold text-text-primary sm:text-[38px]"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {bundles.map((bundle) => (
              <motion.div
                key={bundle.name}
                className={`rounded-[32px] border p-6 shadow-sm transition ${bundle.highlight ? 'border-accent-violet bg-white shadow-soft' : 'border-border bg-white'
                  }`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-text-primary">{bundle.name}</h3>
                    {bundle.highlight ? (
                      <span className="rounded-full bg-[#F3F0FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-violet">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <div className="text-3xl font-extrabold text-text-primary">{bundle.price}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-text-secondary">{bundle.cadence}</div>
                  <p className="text-sm text-text-secondary">{bundle.description}</p>
                </div>
                <div className="mt-5 space-y-3">
                  {bundle.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle size={16} className="text-accent-violet" />
                      {feature}
                    </div>
                  ))}
                </div>
                <button
                  className={`mt-6 w-full rounded-full py-3 text-sm font-semibold transition-all ${bundle.highlight
                    ? 'bg-accent-violet text-white hover:shadow-glow'
                    : 'border border-border text-text-primary hover:bg-gray-50'
                    }`}
                >
                  {bundle.price === 'Custom' ? 'Talk to sales' : 'Get bundle'}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-[36px] bg-[#0F0F10] px-8 py-12 text-white lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              <Sparkles size={16} />
              Bundle support
            </div>
            <h3 className="text-2xl font-bold md:text-3xl">Need a custom bundle?</h3>
            <p className="max-w-xl text-sm text-white/70 md:text-base">
              Tell us your use cases and we will curate the right mix of lessons, templates, and labs.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-white/80">
            Request a bundle
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default BundlesPage;
