import { SessionLog } from '@/context/FunnelContext';

// Generate realistic mock sessions for testing
export function generateMockSessions(): SessionLog[] {
    const sessions: SessionLog[] = [];
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;

    const trafficSources: ('Meta' | 'TikTok' | 'Google')[] = ['Meta', 'TikTok', 'Google'];
    const plans = ['free', 'pro', 'enterprise'];
    const quizAnswerSets = [
        ['Build a new skill', 'Beginner', 'Within a month'],
        ['Improve existing skills', 'Intermediate', '1-3 months'],
        ['Career advancement', 'Advanced', '3-6 months'],
        ['Personal growth', 'Beginner', 'No rush'],
    ];

    // Generate 20 sessions with realistic drop-off patterns
    for (let i = 0; i < 20; i++) {
        const sessionId = `mock-${i}-${Math.random().toString(36).substr(2, 9)}`;
        const startTime = now - Math.random() * 7 * oneDayMs; // Random time in last 7 days
        const trafficSource = trafficSources[Math.floor(Math.random() * trafficSources.length)];

        // Determine drop-off point (realistic funnel behavior)
        let currentStep = 1;
        let status: 'completed' | 'abandoned' = 'abandoned';
        let selectedPlan: string | undefined;
        let quizAnswers = ['', '', ''];
        let endTime: number | undefined;

        const rand = Math.random();

        // 15% drop at landing
        if (rand < 0.15) {
            currentStep = 1;
            status = 'abandoned';
        }
        // 20% drop at quiz
        else if (rand < 0.35) {
            currentStep = 2;
            quizAnswers = quizAnswerSets[Math.floor(Math.random() * quizAnswerSets.length)];
            // Partially filled answers
            quizAnswers[2] = '';
            status = 'abandoned';
        }
        // 10% drop at analysis
        else if (rand < 0.45) {
            currentStep = 3;
            quizAnswers = quizAnswerSets[Math.floor(Math.random() * quizAnswerSets.length)];
            status = 'abandoned';
        }
        // 25% drop at paywall
        else if (rand < 0.70) {
            currentStep = 4;
            quizAnswers = quizAnswerSets[Math.floor(Math.random() * quizAnswerSets.length)];
            status = 'abandoned';
        }
        // 30% complete
        else {
            currentStep = 5;
            quizAnswers = quizAnswerSets[Math.floor(Math.random() * quizAnswerSets.length)];
            selectedPlan = plans[Math.floor(Math.random() * plans.length)];
            status = 'completed';
            endTime = startTime + Math.random() * 180000 + 60000; // 1-4 minutes
        }

        const stepNames = ['Landing', 'Quiz', 'Analysis', 'Pricing', 'Success'];
        const lastStepName = stepNames[currentStep - 1];

        sessions.push({
            sessionId,
            startTime,
            endTime,
            currentStep,
            lastStepName,
            quizAnswers,
            selectedPlan,
            trafficSource,
            status,
        });
    }

    return sessions.sort((a, b) => b.startTime - a.startTime);
}

// Initialize mock data if localStorage is empty
export function initializeMockData() {
    if (typeof window === 'undefined') return;

    try {
        const existing = localStorage.getItem('funnel_sessions');
        if (!existing || JSON.parse(existing).length === 0) {
            const mockSessions = generateMockSessions();
            localStorage.setItem('funnel_sessions', JSON.stringify(mockSessions));
            console.log('✅ Initialized 20 mock sessions for admin dashboard');
        }
    } catch (error) {
        console.error('Failed to initialize mock data:', error);
    }
}
