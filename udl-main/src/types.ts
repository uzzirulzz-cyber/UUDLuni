export type LanguageCode = 'en' | 'ur' | 'zh' | 'fr' | 'es' | 'de' | 'ar' | 'ja';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  slogan: string;
  learnersCount: string;
  color: string;
  audioSamplePhrase: string;
  audioSampleTranslation: string;
}

export interface Course {
  id: string;
  title: string;
  nativeTitle: string;
  language: string;
  languageCode: LanguageCode;
  flag: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  levelRange: string;
  studentsCount: number;
  rating: number;
  reviewsCount: number;
  price: number;
  duration: string;
  totalLessons: number;
  image: string;
  landmark: string;
  landmarkName: string;
  instructor: {
    name: string;
    title: string;
    avatar: string;
    institution: string;
  };
  description: string;
  highlights: string[];
  curriculum: {
    module: string;
    lessons: string[];
  }[];
  popular?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  popular?: boolean;
  description: string;
  features: string[];
  recommendedRole: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  flag: string;
  avatar: string;
  role: string;
  course: string;
  quote: string;
  rating: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'faculty';
  enrolledCoursesCount: number;
  completedCoursesCount: number;
  studyStreakDays: number;
  certificatesCount: number;
  overallProgressPercent: number;
  enrolledCourses: {
    courseId: string;
    title: string;
    language: string;
    flag: string;
    level: string;
    progressPercent: number;
    currentLesson: string;
    nextDeadline: string;
  }[];
  certificates: {
    id: string;
    title: string;
    language: string;
    issueDate: string;
    grade: string;
    credentialId: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  mode?: 'conversation' | 'grammar' | 'vocabulary' | 'translate' | 'quiz';
  targetLanguage?: string;
  source?: 'gemini' | 'offline-tutor';
}

export interface LessonContent {
  vocabulary: {
    term: string;
    phonetic: string;
    translation: string;
    example: string;
  }[];
  grammar: {
    rule: string;
    explanation: string;
    formula?: string;
    examples: string[];
  };
  dialogue: {
    speaker: string;
    text: string;
  }[];
  exercises: {
    id: string;
    type: 'multiple_choice' | 'fill_in_blank' | 'reorder';
    prompt: string;
    options?: string[];
    correctIndex?: number;
    tokens?: string[];
    correctAnswer?: string;
    explanation?: string;
  }[];
  speakingPrompt?: string;
  writingPrompt?: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation?: string;
  }[];
}

export interface DetailedLesson {
  id: string;
  unitId: string;
  courseId: string;
  language: string;
  languageCode: LanguageCode;
  lessonNumber: number;
  title: string;
  description: string;
  type: string;
  content: LessonContent;
  xpReward: number;
  unitTitle: string;
  courseTitle: string;
  instructor: {
    name: string;
    title: string;
    avatar: string;
  };
}

export interface SpeechEvaluationResult {
  overallScore: number;
  accuracyScore: number;
  fluencyScore: number;
  completenessScore: number;
  phonemeFeedback: string;
  tips: string[];
}

export interface WritingEvaluationResult {
  overallScore: number;
  estimatedCEFR: string;
  grammarScore: number;
  vocabScore: number;
  cohesionScore: number;
  nuanceScore: number;
  feedbackMarkdown: string;
  correctedVersion: string;
}

export interface VocabItem {
  id: string;
  user_id: string;
  language_code: string;
  term: string;
  phonetic: string;
  translation: string;
  example_sentence: string;
  example_translation: string;
  box: number;
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  next_review_at: string;
  last_reviewed_at?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Enrollment' | 'Certificates' | 'AI Tutor';
}

export interface BitcoinPaymentInfo {
  address: string;
  label: string;
  memo: string;
  qrCodeDataUrl?: string;
  recommendedAmountBtc: number;
  usdEquivalent: number;
}

export interface ActivationResult {
  verified: boolean;
  licenseKey: string;
  planName: string;
  tier: string;
  txHash: string;
  activatedAt: string;
  aiVerificationSummary: string;
}

