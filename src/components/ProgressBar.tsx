"use client";

import { motion } from 'framer-motion';

interface ProgressBarProps {
    currentQuestion: number;
    totalQuestions: number;
}

export default function ProgressBar({ currentQuestion, totalQuestions }: ProgressBarProps) {
    const progress = (currentQuestion / totalQuestions) * 100;

    return (
        <div className="w-full px-2">
            <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Step {currentQuestion} / {totalQuestions}
                </span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {Math.round(progress)}%
                </span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                />
            </div>
        </div>
    );
}
