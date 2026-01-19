"use client";

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useFunnel } from '@/context/FunnelContext';
import GlassCard from '@/components/GlassCard';

export default function AnalysisPage() {
    const router = useRouter();
    const { logEvent } = useFunnel();

    useEffect(() => {
        logEvent('analysis_started');

        // Simulate analysis for 3 seconds
        const timer = setTimeout(() => {
            logEvent('analysis_completed');
            router.push('/pricing');
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <GlassCard>
            <div className="text-center space-y-10 py-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Analyzing Your Profile...
                    </h1>
                    <p className="text-gray-600 font-medium">
                        We're creating your personalized experience
                    </p>
                </motion.div>

                {/* Elevated Loading Spinner */}
                <motion.div
                    className="flex justify-center relative py-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="relative w-32 h-32">
                        {/* Outer Glow */}
                        <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse" />

                        <motion.div
                            className="absolute inset-0 border-4 border-blue-100 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute inset-0 border-4 border-t-blue-600 border-r-purple-600 border-b-pink-600 border-l-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Center Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-4xl">✨</span>
                        </div>
                    </div>
                </motion.div>

                {/* Progress indicators with checkmarks */}
                <motion.div
                    className="space-y-4 text-left max-w-sm mx-auto bg-white/40 p-6 rounded-2xl border border-white/50 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    {['Processing your answers', 'Customizing recommendations', 'Preparing your dashboard'].map((step, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 + index * 0.8 }}
                        >
                            <div className="relative">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.7 + index * 0.8 }}
                                    className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-sm"
                                >
                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </motion.div>
                                <div className="absolute inset-0 bg-green-500/30 blur-sm rounded-full" />
                            </div>
                            <p className="text-sm font-semibold text-gray-700">{step}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </GlassCard>
    );
}
