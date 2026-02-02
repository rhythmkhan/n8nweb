import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import Hero from '../components/Hero';
import BentoGrid from '../components/BentoGrid';
import Integrations from '../components/Integrations';
import Testimonials from '../components/Testimonials';
import { LocalBusinessSchema, SEOMeta } from '../components/seo';


const HomePage: React.FC = () => {
  // We use refs to track which section is currently in view to trigger
  // specific "active" state animations.
  const heroRef = useRef(null);
  const bentoRef = useRef(null);
  const integrationsRef = useRef(null);
  const testimonialsRef = useRef(null);

  // Adjusted thresholds for mobile where sections might be taller
  const isHeroActive = useInView(heroRef, { amount: 0.2 });
  const isBentoActive = useInView(bentoRef, { amount: 0.2 });
  const isIntegrationsActive = useInView(integrationsRef, { amount: 0.2 });
  const isTestimonialsActive = useInView(testimonialsRef, { amount: 0.2 });
  const faqItems = [
    {
      question: 'What does The N8N BD do?',
      answer: 'It unifies people ops workflows, automation, and reporting in one workspace.',
    },
    {
      question: 'How fast can we launch?',
      answer: 'Most teams connect tools and launch their first workflow in a few days.',
    },
    {
      question: 'Do you support Bangladesh teams?',
      answer: 'Yes. We offer Bangla support, WhatsApp updates, and BDT pricing options.',
    },
    {
      question: 'Can we start small and scale later?',
      answer: 'Yes. Start with core workflows and expand with templates and add-ons as you grow.',
    },
  ];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <SEOMeta />

      {/* Local Business Schema */}
      <LocalBusinessSchema />

      <div ref={heroRef} className="w-full min-h-[100dvh] flex items-center">

        <Hero isActive={isHeroActive} />
      </div>

      <div ref={bentoRef} className="w-full">
        <BentoGrid isActive={isBentoActive} />
      </div>

      <div ref={integrationsRef} className="w-full">
        <Integrations isActive={isIntegrationsActive} />
      </div>

      <div ref={testimonialsRef} className="w-full">
        <Testimonials isActive={isTestimonialsActive} />
      </div>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mt-8 text-2xl font-bold text-text-primary">FAQ</h2>
          <div className="mt-6 space-y-3">
            {faqItems.map((item) => (
              <div key={item.question} className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm">
                <div className="text-sm font-semibold text-text-primary">{item.question}</div>
                <p className="mt-2 text-sm text-text-secondary">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>
    </>
  );
};

export default HomePage;
