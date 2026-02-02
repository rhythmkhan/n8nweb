import React, { useState } from 'react';
import { CreditCard, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface Plan {
    name: string;
    price: number;
    bdt: number;
    features: string[];
    popular?: boolean;
}

const PricingPage: React.FC = () => {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

    const plans: Plan[] = [
        {
            name: 'Free',
            price: 0,
            bdt: 0,
            features: [
                'Access to free courses',
                'Community forum access',
                'Basic workflow templates',
                'Email support'
            ]
        },
        {
            name: 'Pro',
            price: billingCycle === 'monthly' ? 9 : 90,
            bdt: billingCycle === 'monthly' ? 1000 : 10000,
            popular: true,
            features: [
                'All free features',
                'Access to all premium courses',
                'Download all workflow templates',
                'Priority email support',
                'Certificate of completion',
                'Live Q&A sessions'
            ]
        },
        {
            name: 'Enterprise',
            price: billingCycle === 'monthly' ? 49 : 490,
            bdt: billingCycle === 'monthly' ? 5000 : 50000,
            features: [
                'All Pro features',
                'Custom workflow consultation',
                '1-on-1 mentorship sessions',
                'Team access (5 members)',
                'Custom certificates',
                'Dedicated support channel',
                'Early access to new content'
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Start learning n8n automation today
                    </p>

                    {/* Billing Toggle */}
                    <div className="inline-flex items-center gap-4 p-1 bg-gray-100 rounded-lg">
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            className={`px-6 py-2 rounded-lg transition ${billingCycle === 'monthly'
                                    ? 'bg-white text-gray-900 shadow'
                                    : 'text-gray-600'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingCycle('yearly')}
                            className={`px-6 py-2 rounded-lg transition ${billingCycle === 'yearly'
                                    ? 'bg-white text-gray-900 shadow'
                                    : 'text-gray-600'
                                }`}
                        >
                            Yearly <span className="text-green-600 font-semibold ml-1">(Save 17%)</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`bg-white rounded-2xl border-2 p-8 relative ${plan.popular
                                    ? 'border-accent-violet shadow-xl scale-105'
                                    : 'border-gray-200'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-violet text-white rounded-full text-sm font-bold">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                                {billingCycle === 'monthly' && plan.price > 0 && (
                                    <span className="text-gray-500">/month</span>
                                )}
                                <p className="text-sm text-gray-500 mt-1">৳{plan.bdt.toLocaleString()} BDT</p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className="text-green-600 shrink-0 mt-0.5" size={20} />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3 rounded-lg font-medium transition ${plan.popular
                                        ? 'bg-accent-violet text-white hover:bg-opacity-90'
                                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                    }`}
                            >
                                {plan.price === 0 ? 'Get Started' : 'Subscribe Now'}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Payment Methods */}
                <div className="mt-12 bg-white rounded-xl border border-gray-200 p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Accepted Payment Methods</h3>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {['bKash', 'Nagad', 'Rocket', 'Visa', 'Mastercard', 'Stripe'].map((method) => (
                            <div
                                key={method}
                                className="px-6 py-3 bg-gray-50 border border-gray-200 rounded-lg font-medium text-gray-700"
                            >
                                {method}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
