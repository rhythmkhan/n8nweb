import React from 'react';
import { motion } from 'framer-motion';
import BlurText from '../components/BlurText';
import { LocalBusinessSchema, SEOMeta, BreadcrumbSchema } from '../components/seo';

const SylhetPage: React.FC = () => {
    return (
        <div className="min-h-screen px-4 pb-12 pt-24 sm:px-6 md:pb-14 md:pt-32">
            {/* SEO */}
            <SEOMeta
                title="n8n Training in Sylhet - Workflow Automation Course | Bangladesh"
                description="Expert n8n workflow automation training in Sylhet. Learn to automate business processes, integrate apps, and boost productivity. In-person workshops and online courses available."
                keywords="n8n Sylhet, automation training Sylhet, n8n course Sylhet, workflow automation Sylhet, n8n workshop Bangladesh"
                url="https://yourwebsite.com/n8n-training-sylhet"
            />

            <LocalBusinessSchema
                name="The N8N BD - Sylhet Training Center"
                city="Sylhet"
                region="Sylhet Division"
                description="n8n workflow automation training and consultation services in Sylhet, Bangladesh"
            />

            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Locations', url: '/locations' },
                    { name: 'Sylhet' }
                ]}
            />

            <div className="mx-auto max-w-5xl">
                {/* Hero Section */}
                <div className="space-y-6 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Sylhet</p>
                    <BlurText
                        text="n8n Automation Training in Sylhet 🍃"
                        tag="h1"
                        className="text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl"
                    />
                    <p className="mx-auto max-w-2xl text-base text-text-secondary sm:text-lg">
                        Professional workflow automation training for Sylhet's businesses and professionals.
                        Learn n8n to streamline operations, save time, and scale efficiently.
                    </p>
                </div>

                {/* Why Sylhet Section */}
                <motion.div
                    className="mt-12 rounded-[32px] border border-border bg-white p-8 shadow-soft"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="mb-6 text-2xl font-bold text-text-primary">Why n8n for Sylhet Businesses?</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        {[
                            {
                                title: 'Tea Estate Management',
                                description: 'Automate inventory tracking, production monitoring, and export documentation for tea gardens.',
                                emoji: '🍵'
                            },
                            {
                                title: 'Tourism & Hospitality',
                                description: 'Streamline booking systems, customer communications, and review management for hotels and tour operators.',
                                emoji: '🏨'
                            },
                            {
                                title: 'Educational Institutions',
                                description: 'Automate student enrollment, attendance tracking, and parent communication systems.',
                                emoji: '🎓'
                            },
                            {
                                title: 'Retail & E-commerce',
                                description: 'Connect your online store with inventory, shipping, and customer support systems.',
                                emoji: '🛍️'
                            }
                        ].map((item) => (
                            <div key={item.title} className="rounded-2xl bg-gray-50 p-6">
                                <div className="mb-3 text-3xl">{item.emoji}</div>
                                <h3 className="mb-2 text-lg font-semibold text-text-primary">{item.title}</h3>
                                <p className="text-sm text-text-secondary">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Training Options */}
                <div className="mt-12">
                    <h2 className="mb-6 text-center text-2xl font-bold text-text-primary">Training Options in Sylhet</h2>
                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            {
                                title: 'In-Person Workshop',
                                price: '৳8,000',
                                features: ['2-day intensive', 'Hands-on practice', 'Certificate included', 'Tea break & lunch']
                            },
                            {
                                title: 'Online Course',
                                price: '৳5,000',
                                features: ['Self-paced', '6 weeks access', 'Live Q&A sessions', 'Lifetime updates'],
                                popular: true
                            },
                            {
                                title: 'Enterprise Training',
                                price: 'Custom',
                                features: ['On-site training', 'Custom curriculum', 'Team workshops', 'Ongoing support']
                            }
                        ].map((option) => (
                            <motion.div
                                key={option.title}
                                className={`rounded-[28px] border p-6 ${option.popular
                                        ? 'border-accent-violet bg-white shadow-soft'
                                        : 'border-border bg-white'
                                    }`}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                            >
                                {option.popular && (
                                    <span className="mb-3 inline-block rounded-full bg-[#F3F0FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-violet">
                                        Popular
                                    </span>
                                )}
                                <h3 className="mb-2 text-xl font-bold text-text-primary">{option.title}</h3>
                                <div className="mb-4 text-3xl font-extrabold text-text-primary">{option.price}</div>
                                <ul className="space-y-2">
                                    {option.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                                            <span className="text-accent-violet">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className={`mt-6 w-full rounded-full py-3 text-sm font-semibold transition-all ${option.popular
                                            ? 'bg-accent-violet text-white hover:shadow-glow'
                                            : 'border border-border text-text-primary hover:bg-gray-50'
                                        }`}
                                >
                                    Get Started
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Sylhet Success Story */}
                <motion.div
                    className="mt-12 rounded-[32px] bg-gradient-to-br from-[#F3F0FF] to-[#E8F5FD] p-8"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="mb-4 text-2xl font-bold text-text-primary">Success Story: Sylhet Tea Export Co.</h2>
                    <p className="mb-4 text-base text-text-secondary">
                        "We automated our entire export documentation process using n8n. What used to take 3 days
                        now happens in 3 hours. The training from N8N BD was practical and focused on our actual needs."
                    </p>
                    <p className="text-sm font-semibold text-text-primary">
                        — Mohammad Rizwan, Operations Manager
                    </p>
                </motion.div>

                {/* CTA Section */}
                <div className="mt-12 text-center">
                    <h2 className="mb-4 text-2xl font-bold text-text-primary">Ready to Automate?</h2>
                    <p className="mb-6 text-base text-text-secondary">
                        Join Sylhet's growing community of automation experts
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <button className="rounded-full bg-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow sm:text-base">
                            Book Free Consultation
                        </button>
                        <button className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-gray-50 sm:text-base">
                            View Course Details
                        </button>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="mt-12 rounded-2xl border border-border bg-white p-6 text-center">
                    <h3 className="mb-4 text-lg font-semibold text-text-primary">Contact Us - Sylhet</h3>
                    <div className="space-y-2 text-sm text-text-secondary">
                        <p>📍 Training Center: Zindabazar, Sylhet</p>
                        <p>📱 WhatsApp: +880 1XXX-XXXXXX</p>
                        <p>✉️ Email: sylhet@n8nbd.com</p>
                        <p>🕐 Hours: Sat-Thu, 10 AM - 6 PM</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SylhetPage;
