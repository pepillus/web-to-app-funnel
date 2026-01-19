"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Session tracking types
export interface SessionLog {
  sessionId: string;
  startTime: number;
  endTime?: number;
  currentStep: number;
  lastStepName: string;
  quizAnswers: string[];
  selectedPlan?: string;
  trafficSource: 'Meta' | 'TikTok' | 'Google';
  status: 'active' | 'completed' | 'abandoned';
}

interface FunnelContextType {
  currentStep: number;
  quizAnswers: string[];
  currentSessionId: string;
  moveToNextStep: () => void;
  moveToPreviousStep: () => void;
  addAnswer: (answer: string, questionIndex: number) => void;
  selectPlan: (planId: string) => void;
  logEvent: (eventName: string, metadata?: Record<string, any>) => void;
  resetFunnel: () => void;
  startNewSession: () => void;
}

const FunnelContext = createContext<FunnelContextType | undefined>(undefined);

// Helper: Generate UUID
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Helper: Random traffic source
function getRandomTrafficSource(): 'Meta' | 'TikTok' | 'Google' {
  const sources: ('Meta' | 'TikTok' | 'Google')[] = ['Meta', 'TikTok', 'Google'];
  return sources[Math.floor(Math.random() * sources.length)];
}

// Helper: Get step name
function getStepName(step: number): string {
  const stepNames = ['Landing', 'Quiz', 'Analysis', 'Pricing', 'Success'];
  return stepNames[step - 1] || 'Unknown';
}

// Helper: Load sessions from localStorage
function loadSessions(): SessionLog[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('funnel_sessions');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Helper: Save sessions to localStorage
function saveSessions(sessions: SessionLog[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('funnel_sessions', JSON.stringify(sessions));
  } catch (error) {
    console.error('Failed to save sessions:', error);
  }
}

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState<string[]>(['', '', '']);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [selectedPlan, setSelectedPlanState] = useState<string>('');

  // Function to start a new session (called when user clicks "Get Started")
  const startNewSession = () => {
    const sessionId = generateUUID();
    setCurrentSessionId(sessionId);

    // Create new session log
    const newSession: SessionLog = {
      sessionId,
      startTime: Date.now(),
      currentStep: 1,
      lastStepName: 'Landing',
      quizAnswers: ['', '', ''],
      trafficSource: getRandomTrafficSource(),
      status: 'active',
    };

    const sessions = loadSessions();
    sessions.push(newSession);
    saveSessions(sessions);

    logEvent('funnel_started');
  };

  // Cleanup: Mark session as abandoned on unmount if still active
  useEffect(() => {
    return () => {
      if (!currentSessionId) return;

      const sessions = loadSessions();
      const session = sessions.find(s => s.sessionId === currentSessionId);
      if (session && session.status === 'active') {
        session.status = 'abandoned';
        session.endTime = Date.now();
        saveSessions(sessions);
      }
    };
  }, [currentSessionId]);

  // Update session in localStorage
  const updateSession = (updates: Partial<SessionLog>) => {
    const sessions = loadSessions();
    const session = sessions.find(s => s.sessionId === currentSessionId);
    if (session) {
      Object.assign(session, updates);
      saveSessions(sessions);
    }
  };

  const moveToNextStep = () => {
    const nextStep = Math.min(currentStep + 1, 5);
    setCurrentStep(nextStep);

    updateSession({
      currentStep: nextStep,
      lastStepName: getStepName(nextStep),
    });

    logEvent(`step_${nextStep}_visited`);
  };

  const moveToPreviousStep = () => {
    const prevStep = Math.max(currentStep - 1, 1);
    setCurrentStep(prevStep);

    updateSession({
      currentStep: prevStep,
      lastStepName: getStepName(prevStep),
    });
  };

  const addAnswer = (answer: string, questionIndex: number) => {
    setQuizAnswers((prev) => {
      const updated = [...prev];
      updated[questionIndex] = answer;

      updateSession({
        quizAnswers: updated,
      });

      return updated;
    });
    logEvent('quiz_answer_selected', { questionIndex, answer });
  };

  const selectPlan = (planId: string) => {
    setSelectedPlanState(planId);

    updateSession({
      selectedPlan: planId,
    });

    logEvent('pricing_plan_selected', { planId });
  };

  const logEvent = (eventName: string, metadata?: Record<string, any>) => {
    console.log(`Pixel Event: ${eventName}`, metadata || {});

    // Mark session as completed when reaching success page
    if (eventName === 'success_page_viewed') {
      updateSession({
        status: 'completed',
        endTime: Date.now(),
      });
    }
  };

  const resetFunnel = () => {
    setCurrentStep(1);
    setQuizAnswers(['', '', '']);
    setSelectedPlanState('');
    logEvent('funnel_reset');
  };

  return (
    <FunnelContext.Provider
      value={{
        currentStep,
        quizAnswers,
        currentSessionId,
        moveToNextStep,
        moveToPreviousStep,
        addAnswer,
        selectPlan,
        logEvent,
        resetFunnel,
        startNewSession,
      }}
    >
      {children}
    </FunnelContext.Provider>
  );
}

export function useFunnel() {
  const context = useContext(FunnelContext);
  if (context === undefined) {
    throw new Error('useFunnel must be used within a FunnelProvider');
  }
  return context;
}

// Admin hook to access all sessions
export function useSessions(): SessionLog[] {
  const [sessions, setSessions] = useState<SessionLog[]>([]);

  useEffect(() => {
    setSessions(loadSessions());

    // Poll for updates every 2 seconds
    const interval = setInterval(() => {
      setSessions(loadSessions());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return sessions;
}
