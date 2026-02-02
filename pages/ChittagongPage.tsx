import React from 'react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { SEOMeta, LocalBusinessSchema, BreadcrumbSchema } from '../components/seo';

const ChittagongPage: React.FC = () => {
    return (
        <div className="w-full">
            {/* SEO */}
            <SEOMeta
                title="n8n Training in Chittagong | Workflow Automation Course Bangladesh"
                description="Learn n8n workflow automation in Chittagong. Professional training, online courses, and automation services for Chittagong businesses and tech teams."
                keywords="n8n Chittagong, automation training Chittagong, n8n course Chittagong, workflow automation Bangladesh"
                url="https://yourwebsite.com/n8n-training-chittagong"
            />

            <LocalBusinessSchema
                address={{
                    city: 'Chittagong',
                    region: 'Chittagong Division',
                    country: 'BD'
                }}
            />

            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: 'https://yourwebsite.com/' },
                    { name: 'Locations', url: 'https://yourwebsite.com/#locations' },
                    { name: 'Chittagong' }
                ]}
            />

            {/* Hero */}
            <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-28 md:pb-16">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute -top-24 right-0 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.14),transparent_70%)]" />
                    <div className="absolute -bottom-24 left-4 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.12),transparent_70%)]" />
                </div>

                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-text-secondary">
                        <span className="px-3 py-1 rounded-full bg-white border border-border">Chittagong</span>
                        <span className="px-3 py-1 rounded-full bg-white border border-border">Bangladesh</span>
                    </div>

                    <BlurText
                        text="n8n Training in Chittagong"
                        tag="h1"
                        mode="word"
                        trigger="mount"
                        className="text-[32px] sm:text-[42px] lg:text-[54px] font-extrabold text-text-primary leading-[1.05]"
                    />

                    <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
                        Professional n8n workflow automation training for Chittagong's growing tech ecosystem. Learn automation in Bangla with practical projects tailored for port logistics, trade, and local businesses.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="px-4 sm:px-6 pb-16 md:pb-20">
                <div className="mx-auto max-w-4xl space-y-8">

                    {/* Why Chittagong */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">Why Choose n8n Training in Chittagong?</h2>
                        <div className="space-y-4 text-text-secondary">
                            <p>
                                As Bangladesh's commercial capital and port city, Chittagong has unique automation needs—from logistics coordination to trade documentation. Our n8n training helps Chittagong teams streamline operations with powerful workflow automation.
                            </p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>Online live training</strong> with Bangla instruction</li>
                                <li><strong>On-site workshops</strong> available for corporate teams</li>
                                <li><strong>Industry-specific examples:</strong> Shipping, logistics, trade automation</li>
                                <li><strong>Flexible schedule</strong> for working professionals</li>
                                <li><strong>Post-training support</strong> via WhatsApp</li>
                            </ul>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">What We Offer in Chittagong</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">🎓 Training Options</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Online live classes</li>
                                    <li>• Corporate workshops</li>
                                    <li>• Self-paced courses</li>
                                    <li>• Certification programs</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">☁️ Hosting & Setup</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Cloud hosting setup</li>
                                    <li>• VPS configuration</li>
                                    <li>• BDT pricing</li>
                                    <li>• Bangla support</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">💼 Automation Services</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Process automation</li>
                                    <li>• Workflow design</li>
                                    <li>• Integration setup</li>
                                    <li>• Maintenance support</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">📦 Industry Templates</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Logistics automation</li>
                                    <li>• Trade documentation</li>
                                    <li>• Customer follow-up</li>
                                    <li>• Reporting flows</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Chittagong-Specific Use Cases */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">Chittagong Industry Use Cases</h2>
                        <div className="space-y-3 text-text-secondary">
                            <p><strong>Logistics:</strong> Shipment tracking → WhatsApp updates → automated reports</p>
                            <p><strong>Import/Export:</strong> Document processing → approval workflows → notifications</p>
                            <p><strong>Retail:</strong> Inventory sync → supplier orders → payment reminders</p>
                            <p><strong>Services:</strong> Lead capture → CRM update → follow-up automation</p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="rounded-2xl border border-border bg-gradient-to-r from-accent-violet to-[#8B6EFF] text-white p-6 sm:p-7 shadow-soft">
                        <h3 className="text-2xl font-bold mb-2">Start Your Automation Journey</h3>
                        <p className="text-white/90 mb-4">
                            Join Chittagong professionals learning n8n automation. Online classes available now!
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                to="/course"
                                className="rounded-full bg-white text-text-primary px-5 py-3 text-sm font-semibold hover:shadow-lg transition"
                            >
                                View courses
                            </Link>
                            <Link
                                to="/book-demo"
                                className="rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                            >
                                Book a demo
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ChittagongPage;
