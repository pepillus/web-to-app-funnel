export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What's your primary goal?",
    options: [
      "Build a new skill",
      "Advance my career",
      "Start a side project",
      "Personal growth"
    ]
  },
  {
    id: 2,
    question: "How experienced are you?",
    options: [
      "Complete beginner",
      "Some experience",
      "Intermediate level",
      "Advanced professional"
    ]
  },
  {
    id: 3,
    question: "What's your timeline?",
    options: [
      "Just browsing",
      "1-3 months",
      "3-6 months",
      "6+ months"
    ]
  }
];

export const pricingTiers = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      'Basic access',
      'Limited features',
      'Community support'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    features: [
      'Full access',
      'All features unlocked',
      'Priority support',
      'Advanced analytics'
    ],
    recommended: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    features: [
      'Everything in Pro',
      'Custom integrations',
      'Dedicated support',
      'Team collaboration'
    ]
  }
];
