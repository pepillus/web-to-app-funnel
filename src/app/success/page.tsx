"use client";

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useFunnel } from '@/context/FunnelContext';
import GlassCard from '@/components/GlassCard';

export default function SuccessPage() {
    const { logEvent } = useFunnel();

    useEffect(() => {
        logEvent('success_page_viewed');
    }, []);

    return (
        <GlassCard>
            <div className="text-center space-y-8">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full mx-auto flex items-center justify-center shadow-lg shadow-green-500/30"
                >
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
                        Welcome Aboard! 🎉
                    </h1>
                    <p className="text-lg text-gray-600 font-medium">
                        You're all set! Let's get you started with our mobile app.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gray-50/50 rounded-2xl p-6 space-y-4 border border-white/50 backdrop-blur-sm"
                >
                    <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Download Mobile App</h2>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-center gap-3 bg-black text-white px-6 py-3.5 rounded-xl hover:bg-gray-800 transition-all hover:scale-[1.02] shadow-lg">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                            <div className="text-left leading-none">
                                <div className="text-[10px] uppercase font-medium text-gray-300">Download on the</div>
                                <div className="text-sm font-bold">App Store</div>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-center gap-3 bg-black text-white px-6 py-3.5 rounded-xl hover:bg-gray-800 transition-all hover:scale-[1.02] shadow-lg">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                            </svg>
                            <div className="text-left leading-none">
                                <div className="text-[10px] uppercase font-medium text-gray-300">Get it on</div>
                                <div className="text-sm font-bold">Google Play</div>
                            </div>
                        </button>
                    </div>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xs text-gray-500 font-medium"
                >
                    Check your email for login instructions and exclusive bonuses!
                </motion.p>
            </div>
        </GlassCard>
    );
}
