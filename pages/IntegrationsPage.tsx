import React from 'react';
import { motion } from 'framer-motion';
import { Code, CreditCard, Database, FileText, MessageSquare, PlugZap, Webhook } from 'lucide-react';
import BlurText from '../components/BlurText';
import Integrations from '../components/Integrations';

const integrationCategories = [
  {
    title: 'Communication',
    description: 'Slack, Teams, Zoom, Meet',
    Icon: MessageSquare
  },
  {
    title: 'Finance',
    description: 'Stripe, Netsuite, QuickBooks',
    Icon: CreditCard
  },
  {
    title: 'Data & BI',
    description: 'Snowflake, BigQuery, Redshift',
    Icon: Database
  },
  {
    title: 'Engineering',
    description: 'GitHub, Jira, Linear',
    Icon: Code
  },
  {
    title: 'Documents',
    description: 'Google Drive, Notion, Box',
    Icon: FileText
  },
  {
    title: 'Custom',
    description: 'API, webhooks, CSV import',
    Icon: Webhook
  }
];

const IntegrationsPage: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-6 pt-32 pb-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-10 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,109,0.18),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Integrations</span>
            <BlurText
              text="Connect every tool your teams already love."
              className="text-[38px] sm:text-[50px] lg:text-[62px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Keep data flowing between your favorite tools. The N8N BD connects HR, finance, IT, and ops
              so updates happen once and sync everywhere.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Explore integrations
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Talk to sales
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
              Integration coverage
              <PlugZap size={16} className="text-accent-cyan" />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { value: '120+', label: 'Native apps' },
                { value: '<5m', label: 'Average setup' },
                { value: '24/7', label: 'Sync monitoring' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {['SSO-ready connections', 'Field-level sync', 'Audit logging'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-6">
        <Integrations isActive />
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <BlurText
            text="Browse integration categories"
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {integrationCategories.map(({ title, description, Icon }) => (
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
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Need a custom connector?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Build on our API or let us create a tailored integration to match your internal tools.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm md:text-base hover:shadow-glow transition-all">
            Contact integrations team
          </button>
        </div>
      </section>
    </div>
  );
};

export default IntegrationsPage;
