import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CreditCard, Smartphone, DollarSign, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const PaymentPage: React.FC = () => {
    const { planId } = useParams();
    const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'bkash' | 'nagad' | 'rocket'>('bkash');
    const [processing, setProcessing] = useState(false);

    const planDetails = {
        pro: { name: 'Pro Plan', price: 9, bdt: 1000 },
        enterprise: { name: 'Enterprise Plan', price: 49, bdt: 5000 }
    };

    const plan = planDetails[planId as keyof typeof planDetails] || planDetails.pro;

    const handlePayment = async () => {
        setProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            alert(`Payment processed successfully via ${paymentMethod}!`);
            setProcessing(false);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-accent-violet to-accent-cyan text-white p-8">
                        <h1 className="text-3xl font-bold mb-2">Complete Your Purchase</h1>
                        <p className="text-white/80">Subscribe to {plan.name}</p>
                    </div>

                    <div className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Payment Methods */}
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Select Payment Method</h2>

                                {/* Bangladesh Mobile Banking */}
                                <div className="space-y-3 mb-6">
                                    <h3 className="text-sm font-medium text-gray-700 mb-2">Mobile Banking (Bangladesh)</h3>
                                    {[
                                        { id: 'bkash', name: 'bKash', icon: Smartphone },
                                        { id: 'nagad', name: 'Nagad', icon: Smartphone },
                                        { id: 'rocket', name: 'Rocket', icon: Smartphone }
                                    ].map((method) => (
                                        <button
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id as any)}
                                            className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-3 ${paymentMethod === method.id
                                                ? 'border-accent-violet bg-purple-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <method.icon size={24} className="text-gray-600" />
                                            <span className="font-medium text-gray-900">{method.name}</span>
                                            {paymentMethod === method.id && (
                                                <Check className="ml-auto text-accent-violet" size={20} />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Card Payment */}
                                <div>
                                    <h3 className="text-sm font-medium text-gray-700 mb-2">Card Payment</h3>
                                    <button
                                        onClick={() => setPaymentMethod('stripe')}
                                        className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-3 ${paymentMethod === 'stripe'
                                            ? 'border-accent-violet bg-purple-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <CreditCard size={24} className="text-gray-600" />
                                        <span className="font-medium text-gray-900">Credit/Debit Card (Stripe)</span>
                                        {paymentMethod === 'stripe' && (
                                            <Check className="ml-auto text-accent-violet" size={20} />
                                        )}
                                    </button>
                                </div>

                                {/* Payment Form */}
                                {paymentMethod === 'stripe' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 space-y-4"
                                    >
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                                            <input
                                                type="text"
                                                placeholder="4242 4242 4242 4242"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry</label>
                                                <input
                                                    type="text"
                                                    placeholder="MM/YY"
                                                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                                                <input
                                                    type="text"
                                                    placeholder="123"
                                                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {paymentMethod !== 'stripe' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6"
                                    >
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-blue-900 mb-2">
                                                {paymentMethod.toUpperCase()} Payment Instructions
                                            </h4>
                                            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                                                <li>Open your {paymentMethod.toUpperCase()} app</li>
                                                <li>Go to Send Money</li>
                                                <li>Enter merchant number: 01XXX-XXXXXX</li>
                                                <li>Amount: ৳{plan.bdt.toLocaleString()}</li>
                                                <li>Complete the transaction</li>
                                                <li>Enter transaction ID below</li>
                                            </ol>
                                        </div>
                                        <div className="mt-4">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Transaction ID</label>
                                            <input
                                                type="text"
                                                placeholder="Enter transaction ID"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3"
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            {/* Order Summary */}
                            <div>
                                <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                                    <div className="space-y-3 mb-6">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Plan</span>
                                            <span className="font-medium text-gray-900">{plan.name}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Billing</span>
                                            <span className="font-medium text-gray-900">Monthly</span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-3 flex justify-between">
                                            <span className="font-semibold text-gray-900">Total</span>
                                            <div className="text-right">
                                                <p className="font-bold text-2xl text-gray-900">${plan.price}</p>
                                                <p className="text-sm text-gray-500">৳{plan.bdt.toLocaleString()} BDT</p>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handlePayment}
                                        disabled={processing}
                                        className="w-full py-4 bg-gradient-to-r from-accent-violet to-accent-cyan text-white rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
                                    >
                                        {processing ? 'Processing...' : `Pay ৳${plan.bdt.toLocaleString()}`}
                                    </button>

                                    <div className="mt-4 text-center">
                                        <p className="text-xs text-gray-500">
                                            Secure payment powered by Stripe & SSL Commerz
                                        </p>
                                    </div>

                                    {/* Features */}
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <h3 className="font-semibold text-gray-900 mb-3">Included in your plan:</h3>
                                        <ul className="space-y-2">
                                            {[
                                                'All premium courses',
                                                'Workflow templates',
                                                'Certificate of completion',
                                                'Priority support',
                                                'Live Q&A sessions'
                                            ].map((feature, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                                    <Check size={16} className="text-green-600" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
