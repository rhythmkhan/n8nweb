import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';

const products = [
  {
    title: 'Automation playbooks',
    price: '$49',
    description: 'Curated workflow blueprints for people ops, finance, and operations teams.',
  },
  {
    title: 'Team training bundle',
    price: '$199',
    description: 'Hands-on labs, onboarding templates, and live enablement sessions.',
  },
  {
    title: 'Compliance toolkit',
    price: '$129',
    description: 'Audit-ready policies, reporting templates, and monitoring checklists.',
  },
  {
    title: 'Executive dashboard kit',
    price: '$79',
    description: 'Leadership-ready dashboards with KPI definitions and rollout guides.',
  },
];

const ShopPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Store</p>
          <BlurText
            text="Shop"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Ready-to-use assets and enablement kits to accelerate your n8n rollout.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <motion.article
              key={product.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-text-primary">{product.title}</h2>
                  <p className="text-sm text-text-secondary">{product.description}</p>
                </div>
                <span className="rounded-full bg-[#F3F1FF] px-3 py-1 text-xs font-semibold text-text-primary">
                  {product.price}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
                <span>Instant download</span>
                <button
                  type="button"
                  className="rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-glow"
                >
                  View details
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
