"use client";

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFunnel } from '@/context/FunnelContext';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';

export default function LandingPage() {
  const router = useRouter();
  const { startNewSession, logEvent } = useFunnel();

  const handleGetStarted = () => {
    startNewSession(); // Create session when user clicks Get Started
    logEvent('get_started_clicked');
    router.push('/quiz');
  };

  return (
    <GlassCard>
      <div className="text-center space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100/50 text-blue-600 text-sm font-bold mb-4 border border-blue-200/50 backdrop-blur-sm">
            NEW V2.0 IS HERE
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Transform Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-sm">
              Goals Into Reality
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-600 max-w-md mx-auto leading-relaxed font-medium"
        >
          Join thousands who have already taken the first step towards achieving their dreams. Your personalized journey starts here.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 py-6"
        >
          {[
            { icon: "🎯", label: "Personalized" },
            { icon: "⚡", label: "Fast Setup" },
            { icon: "✨", label: "Proven" }
          ].map((feature, idx) => (
            <div key={idx} className="space-y-2 p-3 rounded-2xl bg-white/40 border border-white/40 backdrop-blur-sm">
              <div className="text-3xl drop-shadow-sm">{feature.icon}</div>
              <p className="text-xs text-gray-700 font-bold uppercase tracking-wide">{feature.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <CTAButton
            onClick={handleGetStarted}
            className="w-full shadow-blue-500/25"
          >
            Get Started Now
          </CTAButton>
        </motion.div>

        <p className="text-xs text-gray-500 font-medium">
          No credit card required • Free to start • Cancel anytime
        </p>

        {/* Discreet Admin Link */}
        <div className="pt-4 mt-4 border-t border-gray-200/50">
          <Link
            href="/admin"
            className="text-xs text-gray-400 hover:text-blue-600 transition-colors font-medium"
          >
            Admin Dashboard →
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
