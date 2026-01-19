"use client";

import { motion } from 'framer-motion';

interface QuizQuestionProps {
    question: string;
    options: string[];
    selectedAnswer: string;
    onSelectAnswer: (answer: string) => void;
}

export default function QuizQuestion({
    question,
    options,
    selectedAnswer,
    onSelectAnswer,
}: QuizQuestionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "backOut" }}
            className="space-y-12"
        >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 drop-shadow-sm leading-tight">{question}</h2>

            <div className="space-y-5">
                {options.map((option, index) => (
                    <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelectAnswer(option)}
                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 group ${selectedAnswer === option
                            ? 'border-blue-500/50 bg-blue-50/80 shadow-lg shadow-blue-500/10 backdrop-blur-sm'
                            : 'border-white/40 bg-white/40 hover:border-blue-300/50 hover:shadow-md backdrop-blur-sm'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div
                                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${selectedAnswer === option
                                    ? 'border-blue-600 bg-blue-600 scale-110'
                                    : 'border-gray-400 group-hover:border-blue-400'
                                    }`}
                            >
                                {selectedAnswer === option && (
                                    <motion.div
                                        layoutId="selected-dot"
                                        className="w-2.5 h-2.5 rounded-full bg-white"
                                    />
                                )}
                            </div>
                            <span className={`font-semibold text-lg ${selectedAnswer === option ? 'text-blue-900' : 'text-gray-700 group-hover:text-gray-900'
                                }`}>
                                {option}
                            </span>
                        </div>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}
