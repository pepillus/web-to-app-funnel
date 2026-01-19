"use client";

import { motion } from 'framer-motion';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`relative overflow-hidden bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-[2.5rem] p-10 md:p-14 min-h-[600px] flex flex-col ${className}`}
        >
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
            <div className="relative z-10 flex-1 flex flex-col w-full">
                {children}
            </div>
        </motion.div>
    );
}
