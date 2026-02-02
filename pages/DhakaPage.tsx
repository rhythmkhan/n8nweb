import React from 'react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { SEOMeta, LocalBusinessSchema, BreadcrumbSchema } from '../components/seo';

const DhakaPage: React.FC = () => {
    return (
        <div className="w-full">
            {/* SEO */}
            <SEOMeta
                title="n8n Training in Dhaka | Workflow Automation Course Bangladesh"
                description="Learn n8n workflow automation in Dhaka. In-person and online training, certification programs, and consultation services for Dhaka-based teams and businesses."
                keywords="n8n Dhaka, automation training Dhaka, n8n course Dhaka, workflow automation Bangladesh"
                url="https://yourwebsite.com/n8n-training-dhaka"
            />

            <LocalBusinessSchema
                address={{
                    city: 'Dhaka',
                    region: 'Dhaka Division',
                    country: 'BD'
                }}
            />

            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: 'https://yourwebsite.com/' },
                    { name: 'Locations', url: 'https://yourwebsite.com/#locations' },
                    { name: 'Dhaka' }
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
                        <span className="px-3 py-1 rounded-full bg-white border border-border">Dhaka</span>
                        <span className="px-3 py-1 rounded-full bg-white border border-border">Bangladesh</span>
                    </div>

                    <BlurText
                        text="n8n Training in Dhaka"
                        tag="h1"
                        mode="word"
                        trigger="mount"
                        className="text-[32px] sm:text-[42px] lg:text-[54px] font-extrabold text-text-primary leading-[1.05]"
                    />

                    <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
                        Professional n8n workflow automation training for Dhaka-based teams. Learn automation in Bangla with hands-on projects, local case studies, and certification programs designed for Bangladesh businesses.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="px-4 sm:px-6 pb-16 md:pb-20">
                <div className="mx-auto max-w-4xl space-y-8">

                    {/* Why Dhaka */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">Why Choose n8n Training in Dhaka?</h2>
                        <div className="space-y-4 text-text-secondary">
                            <p>
                                Dhaka is Bangladesh's tech hub, home to thousands of startups, agencies, and enterprises. Our n8n training helps Dhaka teams automate workflows for lead generation, customer support, eCommerce operations, and more.
                            </p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>In-person workshops</strong> available in Gulshan, Banani, and Dhanmondi</li>
                                <li><strong>Online live training</strong> with Bangla instruction</li>
                                <li><strong>Local case studies:</strong> bKash integration, Daraz automation, WhatsApp flows</li>
                                <li><strong>Certification</strong> recognized by Bangladesh tech companies</li>
                                <li><strong>Job placement support</strong> for automation specialists</li>
                            </ul>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">What We Offer in Dhaka</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">🎓 Training Programs</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Weekend workshops</li>
                                    <li>• Corporate training</li>
                                    <li>• 1-on-1 coaching</li>
                                    <li>• Certification courses</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">☁️ Hosting Services</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• BDIX hosting options</li>
                                    <li>• Low-latency servers</li>
                                    <li>• BDT pricing</li>
                                    <li>• Local support</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">💼 Consultation</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Automation audit</li>
                                    <li>• Workflow design</li>
                                    <li>• Implementation support</li>
                                    <li>• Team training</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-border/80 bg-white/90 p-4">
                                <h3 className="font-semibold text-text-primary mb-2">📦 Templates</h3>
                                <ul className="text-sm text-text-secondary space-y-1">
                                    <li>• Lead capture flows</li>
                                    <li>• WhatsApp automation</li>
                                    <li>• eCommerce ops</li>
                                    <li>• CRM integration</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Popular Use Cases */}
                    <div className="rounded-2xl border border-border bg-white/90 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-text-primary mb-4">Popular Dhaka Use Cases</h2>
                        <div className="space-y-3 text-text-secondary">
                            <p><strong>Agencies:</strong> Facebook lead ads → Sheets → WhatsApp follow-up</p>
                            <p><strong>eCommerce:</strong> Daraz/Shopify orders → inventory sync → courier API</p>
                            <p><strong>Startups:</strong> User onboarding → email sequences → Slack notifications</p>
                            <p><strong>Enterprises:</strong> HR workflows, approval chains, report automation</p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="rounded-2xl border border-border bg-gradient-to-r from-accent-violet to-[#8B6EFF] text-white p-6 sm:p-7 shadow-soft">
                        <h3 className="text-2xl font-bold mb-2">Ready to Start in Dhaka?</h3>
                        <p className="text-white/90 mb-4">
                            Join Dhaka's leading n8n automation training program. Weekend batches starting soon!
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

export default DhakaPage;
