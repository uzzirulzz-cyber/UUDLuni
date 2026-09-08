import { Language, Course, PricingPlan, Testimonial, StudentProfile, FAQItem } from '../types';

export const LANGUAGES: Language[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    slogan: 'Global Connect',
    learnersCount: '2.4M+',
    color: '#38BDF8',
    audioSamplePhrase: 'Welcome to the University of Diverse Languages.',
    audioSampleTranslation: 'Global academic and professional lingua franca.'
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    flag: '🇵🇰',
    slogan: 'شیریں زبان و تہذیب',
    learnersCount: '850K+',
    color: '#34D399',
    audioSamplePhrase: 'علم حاصل کرنا ہر انسان کی روحانی اور فکری ضرورت ہے۔',
    audioSampleTranslation: 'Pursuit of knowledge is a spiritual and intellectual need.'
  },
  {
    code: 'zh',
    name: 'Chinese',
    nativeName: '中文',
    flag: '🇨🇳',
    slogan: '中文学习 · 互联天下',
    learnersCount: '1.8M+',
    color: '#F87171',
    audioSamplePhrase: '学而时习之，不亦说乎？千里之行，始于足下。',
    audioSampleTranslation: 'To learn and practice constantly: is it not a pleasure? A journey of a thousand miles begins with a single step.'
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    slogan: 'Ouvrez le monde',
    learnersCount: '1.2M+',
    color: '#60A5FA',
    audioSamplePhrase: 'L\'éducation est l\'arme la plus puissante pour changer le monde.',
    audioSampleTranslation: 'Education is the most powerful weapon to change the world.'
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    slogan: 'Habla al mundo',
    learnersCount: '1.5M+',
    color: '#FBBF24',
    audioSamplePhrase: 'Aprender un idioma nuevo es tener una ventana más para observar el mundo.',
    audioSampleTranslation: 'To learn a new language is to have another window to observe the world.'
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    slogan: 'Neue Perspektiven',
    learnersCount: '920K+',
    color: '#F97316',
    audioSamplePhrase: 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.',
    audioSampleTranslation: 'The limits of my language mean the limits of my world.'
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇦🇪',
    slogan: 'تحدث بثقة وإتقان',
    learnersCount: '1.1M+',
    color: '#10B981',
    audioSamplePhrase: 'اطلبوا العلم من المهد إلى اللحد، فاللغة مفتاح القلوب.',
    audioSampleTranslation: 'Seek knowledge from cradle to grave; language is the key to human hearts.'
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    slogan: '言葉の美と心',
    learnersCount: '780K+',
    color: '#EC4899',
    audioSamplePhrase: '一期一会。言葉を通じて世界と心を通わせる。',
    audioSampleTranslation: 'Once-in-a-lifetime encounter. Connecting hearts through language.'
  }
];

export const COURSES: Course[] = [
  {
    id: 'course-en-01',
    title: 'English Language Course: Academic & Global Fluency',
    nativeTitle: 'English Global Connect',
    language: 'English',
    languageCode: 'en',
    flag: '🇬🇧',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 12540,
    rating: 4.9,
    reviewsCount: 2310,
    price: 99,
    duration: '3 Months (Self-paced)',
    totalLessons: 50,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'London, United Kingdom (Big Ben & Parliament)',
    instructor: {
      name: 'Prof. Alistair Vance, Ph.D.',
      title: 'Senior Fellow of Applied Linguistics, Oxford & UDL',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL Faculty of Humanities'
    },
    description: 'Master English for an international future. Elevate your pronunciation, academic writing, global boardroom communication, and diplomatic debate with interactive live sessions and AI conversational drill.',
    highlights: [
      '50+ High-definition Video Masterclasses',
      'Interactive Live Seminars with Oxford and Ivy League Fellows',
      'Verifiable University Degree Diploma & CEFR C1/C2 Accreditation',
      '24/7 AI-Powered Speech Pronunciation Laboratory'
    ],
    curriculum: [
      {
        module: 'Module 1: Foundations of Global Articulation',
        lessons: ['Phonetics & Accent Neutralization', 'Core Structural Syntax & Rhetoric', 'Idiomatic Nuance in Global English']
      },
      {
        module: 'Module 2: Professional & Academic Discourse',
        lessons: ['International Business Negotiation', 'Academic Research Composition', 'High-Stakes Presentation & Debate']
      },
      {
        module: 'Module 3: Advanced Fluency Capstone',
        lessons: ['Diplomatic Protocol & Nuanced Register', 'Mastery Thesis Defense & AI Audio Exam']
      }
    ],
    popular: true
  },
  {
    id: 'course-ur-01',
    title: 'Urdu Language & Classical Heritage Mastery',
    nativeTitle: 'اردو زبان، ادب اور جدید گفتگو',
    language: 'Urdu',
    languageCode: 'ur',
    flag: '🇵🇰',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 8230,
    rating: 4.8,
    reviewsCount: 1540,
    price: 89,
    duration: '3 Months (Self-paced)',
    totalLessons: 44,
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Lahore, Pakistan (Badshahi Mosque & Shahi Qila)',
    instructor: {
      name: 'Dr. Shahbaz Alam Qureshi',
      title: 'Professor of Oriental Languages & Urdu Literature',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL Department of South Asian Studies'
    },
    description: 'Explore the eloquent poetry, rich prose, and conversational charm of Urdu. Learn Nastaliq calligraphy reading, elegant etiquette (Adaab), and fluent conversational nuance.',
    highlights: [
      'Nastaliq Script Reading & Writing Labs',
      'Classical Poetry Appreciation (Mir, Ghalib, Iqbal)',
      'Modern Media, Broadcasting, and Conversational Urdu',
      'Interactive Voice Recognition for Correct Talaffuz'
    ],
    curriculum: [
      {
        module: 'Module 1: Huroof & Pronunciation (Tahajji)',
        lessons: ['Alphabet & Sound Nuance (Huroof-e-Tahajji)', 'Joining Letters in Nastaliq', 'Basic Conversational Adaab']
      },
      {
        module: 'Module 2: Sentence Structure & Grammar (Qawaid)',
        lessons: ['Ism, Fel aur Mafool (SOV syntax)', 'Tenses & Gender Agreement', 'Idiomatic Expressions (Rozmarrah)']
      },
      {
        module: 'Module 3: Literary & Formal Discourse',
        lessons: ['Poetic Meters & Ghazal Interpretation', 'Journalistic & Broadcast Urdu Fluency']
      }
    ],
    popular: true
  },
  {
    id: 'course-zh-01',
    title: 'Mandarin Chinese: HSK Comprehensive & Commerce',
    nativeTitle: '中文学习 · 商务与学术综合精通',
    language: 'Chinese',
    languageCode: 'zh',
    flag: '🇨🇳',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 6780,
    rating: 4.9,
    reviewsCount: 1210,
    price: 109,
    duration: '4 Months (Self-paced)',
    totalLessons: 60,
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Beijing & Shanghai, China (The Great Wall)',
    instructor: {
      name: 'Prof. Mei-Ling Zhang',
      title: 'Director of Sinology & HSK Assessment Standards',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL East Asian Institute'
    },
    description: 'Master Standard Mandarin (Putonghua) with precision tones, Hanzi stroke order fundamentals, and modern Chinese business diplomacy for global careers.',
    highlights: [
      'Pinyin & 4 Tones Acoustic Coaching',
      '800 Essential Hanzi Characters with Etymology',
      'Business Negotiation & Cross-Cultural Etiquette',
      'HSK 1 through 4 Comprehensive Certification Preparation'
    ],
    curriculum: [
      {
        module: 'Module 1: Tones & Radical System',
        lessons: ['Pinyin Mastery & The Four Tones', 'Character Radicals & Stroke Order', 'Everyday Social Greetings']
      },
      {
        module: 'Module 2: Syntactic Architecture',
        lessons: ['Measure Words (量词) & Time Formats', 'Directional Complements', 'Expressing Conditions & Comparisons']
      },
      {
        module: 'Module 3: Commercial & Diplomatic Mandarin',
        lessons: ['Trade Negotiations & Dinner Protocol', 'Live AI Conversation Simulation']
      }
    ],
    popular: true
  },
  {
    id: 'course-fr-01',
    title: 'French Language: Francophone Culture & Fluency',
    nativeTitle: 'Français : Langue et Diplomatie Internationale',
    language: 'French',
    languageCode: 'fr',
    flag: '🇫🇷',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 9450,
    rating: 4.9,
    reviewsCount: 1870,
    price: 99,
    duration: '3 Months (Self-paced)',
    totalLessons: 48,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Paris, France (Eiffel Tower & Seine River)',
    instructor: {
      name: 'Prof. Jean-Luc Moreau',
      title: 'Sorbonne Fellow & Academic French Chair',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL European Languages'
    },
    description: 'Immerse yourself in French culture, art, philosophy, and international diplomacy. Perfect your accent with AI vocal coaching and achieve DELF/DALF B2/C1 fluency.',
    highlights: [
      'Native French Accent & Liaison Workshops',
      'DELF / DALF Official Preparation Track',
      'Gastronomy, Cinema, and Literature Immersion',
      'Weekly Live Conversational Salons'
    ],
    curriculum: [
      {
        module: 'Module 1: L\'Art de la Conversation',
        lessons: ['Nasal Vowels & Silent Letters', 'Le Présent et le Passé Composé', 'Everyday Parisian Etiquette']
      },
      {
        module: 'Module 2: Subjonctif et Argumentation',
        lessons: ['Le Subjonctif Présent & Passé', 'Expressing Subtle Nuances and Opinions', 'Diplomatic French Registers']
      }
    ],
    popular: true
  },
  {
    id: 'course-es-01',
    title: 'Spanish Global: Commerce, Culture & Fluency',
    nativeTitle: 'Español Global: Comercio y Conversación',
    language: 'Spanish',
    languageCode: 'es',
    flag: '🇪🇸',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 7890,
    rating: 4.8,
    reviewsCount: 1420,
    price: 89,
    duration: '3 Months (Self-paced)',
    totalLessons: 46,
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Madrid, Spain (Gran Vía & Plaza Mayor)',
    instructor: {
      name: 'Dra. Elena Vasquez Ramos',
      title: 'Chair of Hispanic Linguistics, Salamanca & UDL',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL Iberian & Latin American Studies'
    },
    description: 'Speak with confidence across Spain and Latin America. From Seville to Buenos Aires, understand regional nuances, master the subjunctive, and excel in global commerce.',
    highlights: [
      'Comparative Dialects (Castilian vs. Latin American)',
      'Subjunctive & Indirect Object Mastery',
      'DELE Exam Certified Curriculum',
      'AI-Guided Speed Speaking Drills'
    ],
    curriculum: [
      {
        module: 'Module 1: Comunicación Diaria',
        lessons: ['Ser vs. Estar Deep Dive', 'Por vs. Para Clarity', 'Expressing Emotions & Travel Scenarios']
      },
      {
        module: 'Module 2: El Subjuntivo y la Persuasión',
        lessons: ['Presente del Subjuntivo', 'Imperativo & Courteous Commands', 'Business Spanish for Global Trade']
      }
    ],
    popular: false
  },
  {
    id: 'course-de-01',
    title: 'German Academic & Technical Fluency',
    nativeTitle: 'Deutsch: Wissenschaft und Wirtschaft',
    language: 'German',
    languageCode: 'de',
    flag: '🇩🇪',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 5620,
    rating: 4.8,
    reviewsCount: 980,
    price: 99,
    duration: '3.5 Months (Self-paced)',
    totalLessons: 45,
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Berlin, Germany (Brandenburg Gate)',
    instructor: {
      name: 'Dr. Henrik von Stein',
      title: 'Senior Lecturer in Germanic Philology',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL Faculty of Germanic Languages'
    },
    description: 'Structured, logical, and rigorous. Master the four cases (Nominativ, Akkusativ, Dativ, Genitiv), compound noun synthesis, and technical vocabulary for engineering and universities in Germany.',
    highlights: [
      'Case Logic & Preposition Mastery',
      'Technical & Engineering Vocabulary Sets',
      'Goethe-Zertifikat B1/B2/C1 Practice',
      'AI Grammar Diagnostic Checks'
    ],
    curriculum: [
      {
        module: 'Module 1: Die Grundlagen der Grammatik',
        lessons: ['Gender of Nouns (Der/Die/Das rules)', 'The Four Cases Unlocked', 'Separable Prefix Verbs']
      },
      {
        module: 'Module 2: Akademisches Deutsch',
        lessons: ['Konjunktiv II for Politeness & Hypotheses', 'Relative Clauses & Subordinate Word Order']
      }
    ],
    popular: false
  },
  {
    id: 'course-ar-01',
    title: 'Classical & Modern Standard Arabic (Fus\'ha)',
    nativeTitle: 'اللغة العربية الفصحى: بلاغة وتواصل عالمي',
    language: 'Arabic',
    languageCode: 'ar',
    flag: '🇦🇪',
    level: 'All Levels',
    levelRange: 'Beginner ➔ Advanced',
    studentsCount: 8150,
    rating: 4.9,
    reviewsCount: 1680,
    price: 99,
    duration: '4 Months (Self-paced)',
    totalLessons: 52,
    image: 'https://images.unsplash.com/photo-1512632570417-a60008713571?auto=format&fit=crop&w=1200&q=80',
    landmark: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    landmarkName: 'Dubai & Cairo, Middle East',
    instructor: {
      name: 'Prof. Tariq Al-Mansoor',
      title: 'Dean of Arabic Calligraphy & Semitic Linguistics',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
      institution: 'UDL Department of Near Eastern Languages'
    },
    description: 'Learn the language of eloquence, poetry, diplomacy, and history. Master the Arabic root-and-pattern morphology system (Wazn) and engage fluently in international dialogues.',
    highlights: [
      'Root & Pattern (Awzan) Morphological System',
      'Arabic Calligraphy & Reading Fluidity',
      'Media Arabic & Modern United Nations Standards',
      'Interactive Tajweed & Phonetic Articulation'
    ],
    curriculum: [
      {
        module: 'Module 1: The Semitic Alphabet & Sounds',
        lessons: ['Deep Throat Sounds (ح, ع, خ, ق)', 'Connecting Letters & Vowel Diacritics', 'Basic Conversational Greetings']
      },
      {
        module: 'Module 2: Morphology & Sentence Patterns',
        lessons: ['The Root System (ف-ع-ل)', 'Nominal vs. Verbal Sentences', 'I’rab (Case Endings)']
      }
    ],
    popular: false
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-basic',
    name: 'Basic',
    price: 9.99,
    period: 'month',
    description: 'Ideal for independent learners exploring a single foreign language at their own rhythm.',
    features: [
      '1 Full Language Course of your choice',
      'Full Access to Lecture Slides & PDFs',
      'Global Community Forum & Chat Access',
      'Standard Homework Auto-Grading',
      'Mobile & Web Offline Reading'
    ],
    recommendedRole: 'Curious Learner'
  },
  {
    id: 'plan-pro',
    name: 'Pro',
    price: 19.99,
    period: 'month',
    popular: true,
    badge: 'Most Popular',
    description: 'Our flagship university tier for active polyglots, career changers, and university students.',
    features: [
      'Access to Up to 5 Language Courses simultaneously',
      'Verifiable Academic Certificates on completion',
      'Live Monthly Video Seminars with Professors',
      'AI Language-Learning Assistant (Unlimited drills)',
      'Priority Support & Interactive Discussion Rooms',
      'Pronunciation Audio Analyzer'
    ],
    recommendedRole: 'Serious Multilingual Student'
  },
  {
    id: 'plan-premium',
    name: 'Premium',
    price: 29.99,
    period: 'month',
    description: 'All-inclusive executive academic pass with personalized 1-on-1 tutoring and career credentials.',
    features: [
      'All 40+ Language Courses & Future Releases',
      'Unlimited Accredited International Certificates',
      'Bi-weekly 1-on-1 Native Faculty Coaching',
      'VIP Athena AI Assistant with Accent Synthesis',
      'Official University Transcripts & Letter of Recommendation',
      'Lifetime Access to Masterclass Archives'
    ],
    recommendedRole: 'Executive & Career Polyglot'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ayesha Khan',
    country: 'Pakistan',
    flag: '🇵🇰',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    role: 'Software Engineer & Tech Lead',
    course: 'English & Mandarin Chinese',
    quote: 'The English and Chinese courses helped me secure a dream position at an international tech company. The combination of native faculty lectures and the AI voice tutor is simply unparalleled!',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Marco Rossi',
    country: 'Italy',
    flag: '🇮🇹',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    role: 'Diplomatic Affairs Researcher',
    course: 'French & Arabic Mastery',
    quote: 'Learning French and Arabic here was a transformative academic experience. Great teachers, deep cultural insights, and a warm international student community!',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Li Wei',
    country: 'China',
    flag: '🇨🇳',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    role: 'International Trade Specialist',
    course: 'Urdu & German Fluency',
    quote: 'The Urdu literature course is so well-structured with exquisite Nastaliq guidance, and the AI assistant helps me practice pronunciation daily without any judgment.',
    rating: 5
  },
  {
    id: 't-4',
    name: 'Sofia Alvarez',
    country: 'Spain',
    flag: '🇪🇸',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    role: 'Multilingual Translator',
    course: 'German & English Diplomatic Studies',
    quote: 'The verified certificates from UDL carry genuine weight with employers across Europe. The digital learning dashboard kept me motivated throughout my 7-month journey.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I enroll in a course or degree program at UDL?',
    answer: 'Enrolling is fast and effortless. Choose any language course from our Course Catalog, click "Enroll Now", choose your subscription tier (or individual course enrollment), and complete our secure checkout. You receive instant access to the Student Portal, video curriculum, and live seminars.',
    category: 'Enrollment'
  },
  {
    id: 'faq-2',
    question: 'Are the courses completely self-paced or do they have live classes?',
    answer: 'UDL combines the best of both worlds: high-definition self-paced modules you can study 24/7, combined with scheduled weekly interactive live seminars with native faculty. If you miss a live session, high-quality recordings and lecture transcripts are automatically archived in your Student Portal.',
    category: 'General'
  },
  {
    id: 'faq-3',
    question: 'Do you provide accredited and verifiable certificates?',
    answer: 'Yes. Upon scoring 80% or higher on module capstones and oral exams, you are awarded an official UDL Certificate of Proficiency aligned with the international CEFR (A1-C2) standards. Each certificate includes a unique cryptographic verification ID and QR code shareable on LinkedIn and university applications.',
    category: 'Certificates'
  },
  {
    id: 'faq-4',
    question: 'How does the AI Language-Learning Assistant (Athena) work?',
    answer: 'Athena is powered by Google DeepMind Gemini models integrated into our academic pedagogical framework. She acts as your personal 24/7 dialect coach: simulating natural conversations, breaking down complex grammar rules, providing phonetic guides, and generating customized vocabulary challenges tailored to your progress.',
    category: 'AI Tutor'
  },
  {
    id: 'faq-5',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major international Credit/Debit cards (Visa, MasterCard, American Express), PayPal, as well as regional payment methods including JazzCash, EasyPaisa, and direct international bank transfers.',
    category: 'Enrollment'
  },
  {
    id: 'faq-6',
    question: 'Can I request a refund if a course does not suit me?',
    answer: 'We offer an unconditional 14-day money-back guarantee on all subscription plans and course enrollments. If you are not completely satisfied with your learning progress, simply contact our support desk from your student portal for an immediate full refund.',
    category: 'General'
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'std-2026-9812',
  name: 'Ahmed',
  email: 'ahmed@student.udl.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  role: 'student',
  enrolledCoursesCount: 4,
  completedCoursesCount: 2,
  studyStreakDays: 7,
  certificatesCount: 1,
  overallProgressPercent: 64,
  enrolledCourses: [
    {
      courseId: 'course-en-01',
      title: 'English Language Course',
      language: 'English',
      flag: '🇬🇧',
      level: 'Intermediate',
      progressPercent: 70,
      currentLesson: 'Lesson 12: High-Stakes Negotiation & Diplomatic Registers',
      nextDeadline: 'Tomorrow at 6:00 PM'
    },
    {
      courseId: 'course-zh-01',
      title: 'Mandarin Chinese HSK',
      language: 'Chinese',
      flag: '🇨🇳',
      level: 'Beginner',
      progressPercent: 50,
      currentLesson: 'Lesson 8: Hanzi Radicals & Tone Pitch Modulation',
      nextDeadline: 'In 3 days'
    },
    {
      courseId: 'course-fr-01',
      title: 'French Francophone Culture',
      language: 'French',
      flag: '🇫🇷',
      level: 'Beginner',
      progressPercent: 30,
      currentLesson: 'Lesson 4: Les Verbes Irréguliers et la Prononciation',
      nextDeadline: 'In 5 days'
    },
    {
      courseId: 'course-ur-01',
      title: 'Urdu Literary Heritage',
      language: 'Urdu',
      flag: '🇵🇰',
      level: 'Advanced',
      progressPercent: 88,
      currentLesson: 'Lesson 15: Classical Poetry Analysis of Allama Iqbal',
      nextDeadline: 'Sunday at 11:59 PM'
    }
  ],
  certificates: [
    {
      id: 'cert-udl-9941',
      title: 'Diploma in Advanced Academic English (CEFR C1)',
      language: 'English',
      issueDate: 'August 14, 2026',
      grade: 'Distinction (96.4%)',
      credentialId: 'UDL-VERIFY-2026-ENG-8841'
    }
  ]
};
