"use client";

import { motion } from 'framer-motion';

interface CTAButtonProps {
    variant?: 'primary' | 'secondary';
    isLoading?: boolean;
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
}

export default function CTAButton({
    variant = 'primary',
    isLoading = false,
    children,
    className = '',
    onClick,
    disabled,
    type = 'button',
}: CTAButtonProps) {
    // Base styles: Glassmorphism feeling, thinner borders
    const baseStyles = "relative overflow-hidden px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantStyles = {
        primary: "bg-blue-600/90 backdrop-blur-sm text-white hover:bg-blue-600 shadow-lg hover:shadow-blue-500/30 border border-white/10",
        secondary: "bg-white/40 backdrop-blur-md text-blue-700 hover:bg-white/60 border border-white/50 shadow-sm"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            whileHover={{ scale: 1.03, y: -2 }}
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
            disabled={isLoading || disabled}
            onClick={onClick}
            type={type}
        >
            {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing
                </span>
            ) : (
                children
            )}
        </motion.button>
    );
}
