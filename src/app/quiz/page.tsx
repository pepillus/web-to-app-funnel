"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useFunnel } from '@/context/FunnelContext';
import { quizQuestions } from '@/lib/mockData';
import ProgressBar from '@/components/ProgressBar';
import QuizQuestion from '@/components/QuizQuestion';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';

export default function QuizPage() {
    const router = useRouter();
    const { quizAnswers, addAnswer, logEvent } = useFunnel();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState('');

    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

    useEffect(() => {
        logEvent('quiz_started', { questionIndex: currentQuestionIndex });
        const existingAnswer = quizAnswers[currentQuestionIndex];
        if (existingAnswer) {
            setSelectedAnswer(existingAnswer);
        }
    }, [currentQuestionIndex]);

    const handleSelectAnswer = (answer: string) => {
        setSelectedAnswer(answer);
    };

    const handleNext = () => {
        if (!selectedAnswer) return;
        addAnswer(selectedAnswer, currentQuestionIndex);

        if (isLastQuestion) {
            logEvent('quiz_completed');
            router.push('/analysis');
        } else {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer('');
        }
    };

    const handleBack = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
            const previousAnswer = quizAnswers[currentQuestionIndex - 1];
            setSelectedAnswer(previousAnswer || '');
        } else {
            router.push('/');
        }
    };

    return (
        <GlassCard>
            <div className="mb-8">
                <ProgressBar
                    currentQuestion={currentQuestionIndex + 1}
                    totalQuestions={quizQuestions.length}
                />
            </div>

            <div className="flex-grow flex flex-col justify-center">
                <AnimatePresence mode="wait">
                    <QuizQuestion
                        key={currentQuestion.id}
                        question={currentQuestion.question}
                        options={currentQuestion.options}
                        selectedAnswer={selectedAnswer}
                        onSelectAnswer={handleSelectAnswer}
                    />
                </AnimatePresence>
            </div>

            <div className="flex gap-6 mt-12 pt-0">
                <CTAButton
                    variant="secondary"
                    onClick={handleBack}
                    className="flex-1"
                >
                    Back
                </CTAButton>
                <CTAButton
                    onClick={handleNext}
                    disabled={!selectedAnswer}
                    className="flex-1"
                >
                    {isLastQuestion ? 'Complete' : 'Next Step'}
                </CTAButton>
            </div>
        </GlassCard>
    );
}
