"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useFunnel } from '@/context/FunnelContext';
import { pricingTiers } from '@/lib/mockData';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';

export default function PricingPage() {
    const router = useRouter();
    const { logEvent, selectPlan } = useFunnel();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSelectPlan = (planId: string, price: number) => {
        selectPlan(planId);
        logEvent('pricing_plan_selected', { planId, price });
        setIsProcessing(true);

        setTimeout(() => {
            logEvent('payment_completed', { planId, price });
            router.push('/success');
        }, 2000);
    };

    return (
        <GlassCard className="!p-6 md:!p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Choose Your Plan
                </h1>
                <p className="text-gray-600 font-medium">
                    Unlock your full potential today
                </p>
            </div>

            <div className="space-y-4">
                {pricingTiers.map((tier, index) => (
                    <motion.div
                        key={tier.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15 }}
                        className={`relative border rounded-2xl p-6 transition-all duration-300 ${tier.recommended
                            ? 'border-blue-500/30 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 shadow-lg scale-[1.02]'
                            : 'border-white/40 bg-white/40 hover:bg-white/60'
                            } backdrop-blur-sm`}
                    >
                        {tier.recommended && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-blue-500/30 tracking-wide uppercase">
                                Most Popular
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                                <div className="mt-1 flex items-baseline gap-1">
                                    <span className="text-3xl font-extrabold text-gray-900 tracking-tight">${tier.price}</span>
                                    <span className="text-sm text-gray-500 font-medium">/month</span>
                                </div>
                            </div>
                        </div>

                        <ul className="space-y-3 mb-6">
                            {tier.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${tier.recommended ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <CTAButton
                            variant={tier.recommended ? 'primary' : 'secondary'}
                            onClick={() => handleSelectPlan(tier.id, tier.price)}
                            isLoading={isProcessing}
                            disabled={isProcessing}
                            className="w-full text-sm py-3"
                        >
                            {tier.price === 0 ? 'Start Free Trial' : 'Get Started Now'}
                        </CTAButton>
                    </motion.div>
                ))}
            </div>
        </GlassCard>
    );
}
