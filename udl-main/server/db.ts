import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';

const DB_PATH = path.resolve(process.cwd(), 'udl_platform.db');
let dbInstance: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (!dbInstance) {
    dbInstance = new DatabaseSync(DB_PATH);
    // Enable WAL mode for high performance concurrency
    dbInstance.exec('PRAGMA journal_mode = WAL;');
    dbInstance.exec('PRAGMA foreign_keys = ON;');
    initSchema(dbInstance);
  }
  return dbInstance;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      avatar TEXT,
      role TEXT DEFAULT 'student',
      target_language TEXT DEFAULT 'en',
      cefr_level TEXT DEFAULT 'A1',
      xp INTEGER DEFAULT 120,
      streak_days INTEGER DEFAULT 4,
      last_active_date TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      language_code TEXT NOT NULL,
      language_name TEXT NOT NULL,
      cefr_level TEXT NOT NULL,
      title TEXT NOT NULL,
      native_title TEXT NOT NULL,
      description TEXT NOT NULL,
      instructor_name TEXT NOT NULL,
      instructor_title TEXT NOT NULL,
      instructor_avatar TEXT NOT NULL,
      instructor_persona TEXT NOT NULL,
      flag TEXT NOT NULL,
      level_range TEXT NOT NULL,
      duration TEXT NOT NULL,
      price INTEGER DEFAULT 0,
      total_units INTEGER DEFAULT 4,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS curriculum_units (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      unit_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      topic TEXT NOT NULL,
      objective TEXT NOT NULL,
      grammar_focus TEXT NOT NULL,
      vocab_theme TEXT NOT NULL,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      unit_id TEXT NOT NULL,
      lesson_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      type TEXT NOT NULL,
      content_json TEXT NOT NULL,
      xp_reward INTEGER DEFAULT 50,
      FOREIGN KEY (unit_id) REFERENCES curriculum_units(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_enrollments (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT NOT NULL,
      progress_percent REAL DEFAULT 0,
      completed_lessons_count INTEGER DEFAULT 0,
      started_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
      UNIQUE(user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS lesson_completions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      score INTEGER NOT NULL,
      xp_earned INTEGER NOT NULL,
      completed_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS conversation_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      language_code TEXT NOT NULL,
      scenario TEXT NOT NULL,
      scenario_title TEXT NOT NULL,
      teacher_name TEXT NOT NULL,
      messages_json TEXT NOT NULL,
      fluency_score INTEGER DEFAULT 0,
      grammar_score INTEGER DEFAULT 0,
      vocabulary_score INTEGER DEFAULT 0,
      corrections_json TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS speech_evaluations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      language_code TEXT NOT NULL,
      target_phrase TEXT NOT NULL,
      spoken_transcript TEXT NOT NULL,
      overall_score INTEGER NOT NULL,
      accuracy_score INTEGER NOT NULL,
      fluency_score INTEGER NOT NULL,
      phoneme_feedback TEXT NOT NULL,
      tips TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS writing_submissions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      language_code TEXT NOT NULL,
      prompt TEXT NOT NULL,
      essay_text TEXT NOT NULL,
      overall_score INTEGER NOT NULL,
      estimated_cefr TEXT NOT NULL,
      grammar_score INTEGER NOT NULL,
      vocab_score INTEGER NOT NULL,
      cohesion_score INTEGER NOT NULL,
      nuance_score INTEGER NOT NULL,
      feedback_markdown TEXT NOT NULL,
      corrected_version TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS vocab_items (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      language_code TEXT NOT NULL,
      term TEXT NOT NULL,
      phonetic TEXT NOT NULL,
      translation TEXT NOT NULL,
      example_sentence TEXT NOT NULL,
      example_translation TEXT NOT NULL,
      box INTEGER DEFAULT 1,
      ease_factor REAL DEFAULT 2.5,
      interval_days INTEGER DEFAULT 1,
      repetitions INTEGER DEFAULT 0,
      next_review_at TEXT NOT NULL,
      last_reviewed_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS exam_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      language_code TEXT NOT NULL,
      exam_type TEXT NOT NULL,
      title TEXT NOT NULL,
      questions_json TEXT NOT NULL,
      user_answers_json TEXT,
      score_reading INTEGER DEFAULT 0,
      score_listening INTEGER DEFAULT 0,
      score_grammar INTEGER DEFAULT 0,
      score_writing INTEGER DEFAULT 0,
      score_speaking INTEGER DEFAULT 0,
      total_score INTEGER DEFAULT 0,
      passed INTEGER DEFAULT 0,
      achieved_cefr TEXT,
      certificate_id TEXT,
      status TEXT DEFAULT 'in_progress',
      started_at TEXT DEFAULT CURRENT_TIMESTAMP,
      completed_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      credential_id TEXT UNIQUE NOT NULL,
      user_id TEXT NOT NULL,
      recipient_name TEXT NOT NULL,
      language_code TEXT NOT NULL,
      language_name TEXT NOT NULL,
      cefr_level TEXT NOT NULL,
      title TEXT NOT NULL,
      grade TEXT NOT NULL,
      score INTEGER NOT NULL,
      issued_at TEXT NOT NULL,
      qr_data TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS bitcoin_payments (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      user_email TEXT NOT NULL,
      plan_id TEXT NOT NULL,
      plan_name TEXT NOT NULL,
      bitcoin_address TEXT NOT NULL,
      amount_btc REAL NOT NULL,
      amount_usd REAL NOT NULL,
      tx_hash TEXT NOT NULL,
      status TEXT DEFAULT 'CONFIRMED_AI_VERIFIED',
      license_key TEXT NOT NULL,
      ai_summary TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  seedInitialData(db);
}

function seedInitialData(db: DatabaseSync) {
  // Check if default user exists
  const userCheck = db.prepare('SELECT id FROM users WHERE id = ?').get('student-ahmed-01');
  if (!userCheck) {
    db.prepare(`
      INSERT INTO users (id, name, email, avatar, role, target_language, cefr_level, xp, streak_days, last_active_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'student-ahmed-01',
      'Ahmed',
      'ahmed@student.udl.edu',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      'student',
      'ur',
      'B2',
      1480,
      12,
      new Date().toISOString()
    );
  }

  // Seed default courses for English, Urdu, French, Chinese
  const courseCheck = db.prepare('SELECT COUNT(*) as count FROM courses').get() as { count: number };
  if (courseCheck.count === 0) {
    const defaultCourses = [
      {
        id: 'udl-course-en-b2',
        language_code: 'en',
        language_name: 'English',
        cefr_level: 'B2',
        title: 'Advanced English for Global Leadership & Discourse',
        native_title: 'English Academic & Diplomatic Mastery',
        description: 'Comprehensive mastery of formal diplomatic registers, argumentation, nuanced academic writing, and spontaneous international conversation.',
        instructor_name: 'Prof. Athena Wright',
        instructor_title: 'Chair of Global Anglophone Studies',
        instructor_avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        instructor_persona: 'Academic, eloquent, rigorous, with specialized expertise in rhetoric, academic prose, and international business diplomacy.',
        flag: '🇬🇧',
        level_range: 'B2 - C1 Advanced',
        duration: '12 Weeks',
        price: 0
      },
      {
        id: 'udl-course-ur-b2',
        language_code: 'ur',
        language_name: 'Urdu',
        cefr_level: 'B2',
        title: 'Mastery of Urdu Literature, Adab & Nuance',
        native_title: 'اردو فصاحت، بلاغت اور ادبی اسالیب',
        description: 'Deep immersion into classical and contemporary Urdu, advanced Nastaliq literary idioms, formal conversational etiquette (Adab), and persuasive discourse.',
        instructor_name: 'Dr. Tariq Al-Hashimi',
        instructor_title: 'Director of South Asian Linguistics & Adab',
        instructor_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        instructor_persona: 'Poetic, culturally profound, polite, scholar of Mir, Ghalib, Iqbal, and contemporary Urdu journalism.',
        flag: '🇵🇰',
        level_range: 'B1 - B2 Upper Intermediate',
        duration: '10 Weeks',
        price: 0
      },
      {
        id: 'udl-course-fr-b1',
        language_code: 'fr',
        language_name: 'French',
        cefr_level: 'B1',
        title: 'French Diplomatic Conversation & Fluency',
        native_title: 'Français Diplomatique et Débat Contemporain',
        description: 'Fluid oral expression, mastery of nuanced subjunctive tenses, sophisticated cultural dialogues, and structured argumentation in French.',
        instructor_name: 'Prof. Amélie Rochefort',
        instructor_title: 'Fellow in Romance Philology & Sorbonne Alumna',
        instructor_avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        instructor_persona: 'Charming, articulate, culturally refined, prioritizing phonetic liaison precision and idiomatic elegance.',
        flag: '🇫🇷',
        level_range: 'A2 - B1 Intermediate',
        duration: '10 Weeks',
        price: 0
      },
      {
        id: 'udl-course-zh-a2',
        language_code: 'zh',
        language_name: 'Chinese',
        cefr_level: 'A2',
        title: 'Mandarin Chinese Foundations & HSK Accelerated',
        native_title: '商务与日常汉语：声调与汉字进阶',
        description: 'Systematic tone calibration, radical analysis, high-frequency HSK 2-3 vocabulary, and spontaneous situational roleplay.',
        instructor_name: 'Master Li Chengyu',
        instructor_title: 'Professor of Sinology & HSK Chief Evaluator',
        instructor_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        instructor_persona: 'Supportive, methodical, laser-focused on tonal precision (四声) and natural cadence.',
        flag: '🇨🇳',
        level_range: 'A1 - A2 Elementary to Pre-Intermediate',
        duration: '14 Weeks',
        price: 0
      }
    ];

    const insertCourse = db.prepare(`
      INSERT INTO courses (id, language_code, language_name, cefr_level, title, native_title, description, instructor_name, instructor_title, instructor_avatar, instructor_persona, flag, level_range, duration, price)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const c of defaultCourses) {
      insertCourse.run(
        c.id, c.language_code, c.language_name, c.cefr_level, c.title, c.native_title,
        c.description, c.instructor_name, c.instructor_title, c.instructor_avatar,
        c.instructor_persona, c.flag, c.level_range, c.duration, c.price
      );
    }

    // Seed Units & Rich Interactive Lessons for each course
    seedCurriculumUnitsAndLessons(db);

    // Enroll default student
    db.prepare(`
      INSERT OR IGNORE INTO user_enrollments (id, user_id, course_id, progress_percent, completed_lessons_count)
      VALUES (?, ?, ?, ?, ?)
    `).run('enr-ahmed-ur', 'student-ahmed-01', 'udl-course-ur-b2', 65, 4);

    db.prepare(`
      INSERT OR IGNORE INTO user_enrollments (id, user_id, course_id, progress_percent, completed_lessons_count)
      VALUES (?, ?, ?, ?, ?)
    `).run('enr-ahmed-en', 'student-ahmed-01', 'udl-course-en-b2', 40, 2);

    // Seed default certificate
    db.prepare(`
      INSERT OR IGNORE INTO certificates (id, credential_id, user_id, recipient_name, language_code, language_name, cefr_level, title, grade, score, issued_at, qr_data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'cert-ahmed-ur-b1',
      'UDL-UR-B1-89241',
      'student-ahmed-01',
      'Ahmed',
      'ur',
      'Urdu',
      'B1',
      'Diploma of Intermediate Urdu Proficiency & Literature',
      'Distinction',
      94,
      '2026-03-15',
      'https://udl.edu/verify/UDL-UR-B1-89241'
    );

    // Seed initial Spaced Repetition vocabulary
    seedInitialVocab(db, 'student-ahmed-01');
  }
}

function seedCurriculumUnitsAndLessons(db: DatabaseSync) {
  // English Units
  const units = [
    {
      id: 'unit-en-1',
      course_id: 'udl-course-en-b2',
      unit_number: 1,
      title: 'Nuance in Persuasion & Formal Argumentation',
      topic: 'Diplomatic Discourse and Debate',
      objective: 'Master modal verbs of deduction, conditional concessions, and rhetorical precision.',
      grammar_focus: 'Mixed conditionals, inversion for emphasis (e.g., "Rarely have I seen..."), and hedged assertions.',
      vocab_theme: 'Rhetoric, diplomacy, academic critique',
      lessons: [
        {
          id: 'lesson-en-1-1',
          lesson_number: 1,
          title: 'The Art of Tactful Disagreement',
          description: 'Learn how to counter an interlocutor diplomatically without hostility in international settings.',
          type: 'conversation',
          content: {
            vocabulary: [
              { term: 'Unequivocal', phonetic: '/ˌʌn.ɪˈkwɪv.ə.kəl/', translation: 'Leaving no doubt; unambiguous', example: 'The ambassador made an unequivocal statement regarding trade cooperation.' },
              { term: 'Concede', phonetic: '/kənˈsiːd/', translation: 'Acknowledge, surrender an argument tactically', example: 'While I concede that initial costs are elevated, the long-term payoff is profound.' },
              { term: 'Cogent', phonetic: '/ˈkoʊ.dʒənt/', translation: 'Clear, logical, and convincing', example: 'She presented a cogent argument during the university symposium.' }
            ],
            grammar: {
              rule: 'Inversion for Emphasis and Formal Register',
              explanation: 'When negative or restrictive adverbs (rarely, seldom, under no circumstances, not only) are placed at the beginning of a sentence, the subject and auxiliary verb invert.',
              formula: 'Negative Adverb + Auxiliary Verb + Subject + Main Verb',
              examples: [
                'Not only did the delegation accept the protocol, but they also praised its clarity.',
                'Under no circumstances should confidential transcripts be shared without authorization.'
              ]
            },
            dialogue: [
              { speaker: 'Prof. Athena Wright', text: 'Welcome to our international discourse seminar. Consider this premise: Does global multilingualism reduce geopolitical friction?' },
              { speaker: 'Learner', text: 'While one might concede that language barriers foster misunderstandings, cultural alignment requires deeper dialogue.' },
              { speaker: 'Prof. Athena Wright', text: 'Precisely articulated! Notice how using "one might concede" hedges your claim with scholarly poise.' }
            ],
            exercises: [
              {
                id: 'ex-en-1',
                type: 'reorder',
                prompt: 'Rearrange the tokens into a formal inverted sentence:',
                tokens: ['Rarely', 'have', 'we', 'witnessed', 'such', 'diplomatic', 'unity.'],
                correctAnswer: 'Rarely have we witnessed such diplomatic unity.'
              },
              {
                id: 'ex-en-2',
                type: 'multiple_choice',
                prompt: 'Choose the most diplomatically hedged phrasing:',
                options: [
                  'Your proposal is totally flawed and unworkable.',
                  'I am inclined to suggest that certain aspects of the proposal may warrant further review.',
                  'You did not consider budget deficits at all.'
                ],
                correctIndex: 1,
                explanation: '"I am inclined to suggest... may warrant further review" demonstrates master-level diplomatic hedging.'
              }
            ],
            speakingPrompt: 'Speak this sentence with authoritative intonation: "Under no circumstances should we compromise academic integrity."',
            writingPrompt: 'Write a 3-sentence diplomatic response politely declining a colleague’s proposed deadline change while offering an alternative.',
            quiz: [
              {
                question: 'Which word signifies "clear, logical, and thoroughly convincing"?',
                options: ['Ambivalent', 'Cogent', 'Superficial', 'Tenuous'],
                correctIndex: 1
              },
              {
                question: 'Complete the inverted sentence: "Seldom ______ such eloquence in public debate."',
                options: ['we encounter', 'have we encountered', 'did we encountered', 'we have seen'],
                correctIndex: 1
              }
            ]
          }
        },
        {
          id: 'lesson-en-1-2',
          lesson_number: 2,
          title: 'Formulating Academic & Editorial Prose',
          description: 'Construct cohesive paragraphs utilizing discourse markers, nominalization, and lexical cohesion.',
          type: 'mastery',
          content: {
            vocabulary: [
              { term: 'Paradigm', phonetic: '/ˈpær.ə.daɪm/', translation: 'A typical example or pattern of something; a model', example: 'This study marks a significant shift in pedagogical paradigms.' },
              { term: 'Delineate', phonetic: '/dɪˈlɪn.i.eɪt/', translation: 'Describe or portray precisely', example: 'The syllabus delineates all grading rubrics explicitly.' }
            ],
            grammar: {
              rule: 'Nominalization in Scholarly Writing',
              explanation: 'Transforming verbs and adjectives into nouns condenses information, elevating formal prose.',
              formula: 'Verb ("evaluate") -> Noun ("The evaluation of...")',
              examples: [
                'Informal: We evaluated how students performed and saw great progress.',
                'Academic: The evaluation of student performance revealed substantial progress.'
              ]
            },
            dialogue: [
              { speaker: 'Prof. Athena Wright', text: 'Notice how nominalization transforms conversational thoughts into rigorous academic prose.' },
              { speaker: 'Learner', text: 'So instead of saying "we decided quickly", I should write "the prompt decision expedited progress"?' },
              { speaker: 'Prof. Athena Wright', text: 'Splendid! You have captured the essence of academic elevation.' }
            ],
            exercises: [
              {
                id: 'ex-en-3',
                type: 'fill_in_blank',
                prompt: 'Convert "implement" to an academic noun: "The swift ________ of the new curriculum surprised the faculty."',
                correctAnswer: 'implementation'
              }
            ],
            speakingPrompt: 'Articulate clearly: "The delineation of our scientific methodology ensures peer-reviewed reproducibility."',
            writingPrompt: 'Nominalize the sentence: "Because they analyzed the dataset thoroughly, they discovered unexpected anomalies."',
            quiz: [
              {
                question: 'What is the nominalized noun form of the verb "synthesize"?',
                options: ['Synthetic', 'Synthesizer', 'Synthesis', 'Synthesizingly'],
                correctIndex: 2
              }
            ]
          }
        }
      ]
    },
    // Urdu Units
    {
      id: 'unit-ur-1',
      course_id: 'udl-course-ur-b2',
      unit_number: 1,
      title: 'اردو شائستگی اور باوقار مکالمہ (Adab & High-Register Urdu)',
      topic: 'Conversational Etiquette & Nuance',
      objective: 'ماسٹر لیول اردو شائستگی، آپ/جناب کے مراتب، اور صیغہ احترام کی تدریس۔',
      grammar_focus: 'صیغہ احترام، جملے کی ترکیب (SOV)، اور سابقے لاحقے (باہم، باوقار، خوش اسلوبی)',
      vocab_theme: 'تہذیب، مہمان نوازی، ادبی اصطلاحات',
      lessons: [
        {
          id: 'lesson-ur-1-1',
          lesson_number: 1,
          title: 'آدابِ گفتگو اور صیغہ احترام',
          description: 'روزمرہ اور ادبی گفتگو میں اعلیٰ اخلاقی و شائستہ الفاظ کا استعمال۔',
          type: 'conversation',
          content: {
            vocabulary: [
              { term: 'نوازش', phonetic: 'Nawazish', translation: 'Kindness, favor, grace', example: 'یہ آپ کی ذرہ نوازی ہے کہ آپ تشریف لائے۔' },
              { term: 'ممنون', phonetic: 'Mamnoon', translation: 'Grateful, indebted', example: 'میں آپ کی رہنمائی کا دل کی گہرائیوں سے ممنون ہوں۔' },
              { term: 'استفسار', phonetic: 'Istifsaar', translation: 'Inquiry, question posed politely', example: 'کیا میں ایک مختصر استفسار کی جسارت کر سکتا ہوں؟' }
            ],
            grammar: {
              rule: 'صیغہ احترام اور فعل کا جمع استعمال (Honorific Plurals)',
              explanation: 'اردو میں بزرگوں یا معزز ہستیوں کے لیے واحد فاعل کے ساتھ بھی فعل جمع استعمال ہوتا ہے۔',
              formula: 'معزز شخص + فعل (جمع کی صورت میں)۔ جیسے: "استاد محترم تشریف لائے ہیں" نہ کہ "آیا ہے"۔',
              examples: [
                'جناب پرنسپل صاحب خطاب فرما رہے ہیں۔',
                'آپ کب تشریف لائیں گے؟'
              ]
            },
            dialogue: [
              { speaker: 'ڈاکٹر طارق الہاشمی', text: 'خوش آمدید! اردو زبان کی شیرینی اس کے آداب اور تہذیب میں پوشیدہ ہے۔' },
              { speaker: 'طالب علم', text: 'بہت نوازش جناب! میں اردو میں روانی کے ساتھ ساتھ ادبی لطافتیں سیکھنا چاہتا ہوں۔' },
              { speaker: 'ڈاکٹر طارق الہاشمی', text: 'ماشاءاللہ! آپ کا شوق قابلِ دید ہے۔ آئیے پہلے شائستہ استفسار کا طریقہ سمجھتے ہیں۔' }
            ],
            exercises: [
              {
                id: 'ex-ur-1',
                type: 'multiple_choice',
                prompt: 'معزز شخص کو نشست پیش کرتے وقت کون سا جملہ موزوں ترین ہے؟',
                options: [
                  'یہاں بیٹھ جاؤ۔',
                  'تشریف رکھیے۔',
                  'تم اپنی جگہ لے لو۔'
                ],
                correctIndex: 1,
                explanation: '"تشریف رکھیے" اردو میں عزت اور مہمان نوازی کی معراج ہے۔'
              }
            ],
            speakingPrompt: 'واضح تلفظ کے ساتھ دہرائیں: "میں آپ کی شفقت اور رہنمائی کا بے حد ممنون ہوں۔"',
            writingPrompt: 'اپنے استاد محترم کے نام دو جملوں پر مشتمل تشکراتی پیغام لکھیے۔',
            quiz: [
              {
                question: 'لفظ "استفسار" کا درست مفہوم کیا ہے؟',
                options: ['حکم دینا', 'معلومات حاصل کرنا یا پوچھنا', 'انکار کرنا', 'ناراضگی کا اظہار'],
                correctIndex: 1
              }
            ]
          }
        }
      ]
    },
    // French Units
    {
      id: 'unit-fr-1',
      course_id: 'udl-course-fr-b1',
      unit_number: 1,
      title: 'L’Art de la Conversation et du Débat',
      topic: 'Expressing nuanced opinions and hypothetical scenarios',
      objective: 'Master the subjunctive mood, logical connectors, and cultural conversation.',
      grammar_focus: 'Le subjonctif présent avec les verbes de doute et nécessité; les connecteurs logiques.',
      vocab_theme: 'La société, les arts, les débats contemporains',
      lessons: [
        {
          id: 'lesson-fr-1-1',
          lesson_number: 1,
          title: 'Exprimer son Opinion et le Doute',
          description: 'Utiliser le subjonctif pour nuancer ses jugements personnels avec élégance.',
          type: 'grammar',
          content: {
            vocabulary: [
              { term: 'Incontournable', phonetic: '/ɛ̃.kɔ̃.tuʁ.nabl/', translation: 'Unavoidable, essential, a must-see', example: 'Ce musée est une étape incontournable à Paris.' },
              { term: 'L’épanouissement', phonetic: '/e.pa.nwi.səmɑ̃/', translation: 'Fulfillment, blossoming of potential', example: 'L’apprentissage des langues favorise l’épanouissement personnel.' },
              { term: 'À vrai dire', phonetic: '/a vʁɛ diʁ/', translation: 'Truth be told, to tell the truth', example: 'À vrai dire, je partage tout à fait votre point de vue.' }
            ],
            grammar: {
              rule: 'L’emploi du subjonctif après les verbes de sentiment et de doute',
              explanation: 'Quand la proposition principale exprime le doute ou l’émotion (il faut que, je doute que, bien que), le verbe subordonné prend le subjonctif.',
              formula: 'Il faut que / Je doute que + Sujet + Verbe au Subjonctif',
              examples: [
                'Il est essentiel que vous appreniez le vocabulaire avec rigueur.',
                'Je ne pense pas qu’il soit trop tard pour commencer.'
              ]
            },
            dialogue: [
              { speaker: 'Prof. Amélie Rochefort', text: 'Bonjour ! Pensez-vous qu’il soit nécessaire de voyager pour maîtriser une langue ?' },
              { speaker: 'Apprenant', text: 'Bien que le voyage aide beaucoup, je crois que la pratique quotidienne avec l’IA soit tout aussi enrichissante !' },
              { speaker: 'Prof. Amélie Rochefort', text: 'Remarquable utilisation du subjonctif ! Votre accentuation est déjà très prometteuse.' }
            ],
            exercises: [
              {
                id: 'ex-fr-1',
                type: 'multiple_choice',
                prompt: 'Complétez la phrase : "Il faut que tu _______ attentif aux liaisons phonétiques."',
                options: ['es', 'sois', 'seras', 'étais'],
                correctIndex: 1,
                explanation: '"Sois" est le subjonctif présent du verbe être avec la deuxième personne du singulier.'
              }
            ],
            speakingPrompt: 'Prononcez avec fluidité : "Il est primordial que nous préservions la diversité linguistique."',
            writingPrompt: 'Rédigez deux phrases en français en utilisant "Bien que" suivi du subjonctif.',
            quiz: [
              {
                question: 'Quelle phrase requiert obligatoirement le subjonctif ?',
                options: [
                  'Je sais qu’il viendra demain.',
                  'Il est primordial que nous partions à l’heure.',
                  'Je pense qu’elle a raison.'
                ],
                correctIndex: 1
              }
            ]
          }
        }
      ]
    },
    // Chinese Units
    {
      id: 'unit-zh-1',
      course_id: 'udl-course-zh-a2',
      unit_number: 1,
      title: '生活交流与声调进阶 (Daily Life & Tone Mastery)',
      topic: 'Real-world situations, directions, time, and tones',
      objective: 'Master 4 tones and neutral tone, question particles, and essential social interactions.',
      grammar_focus: 'The particle 了 (le) for completed action, measure words (量词), and directional complements.',
      vocab_theme: 'City life, traveling, ordering food, introductions',
      lessons: [
        {
          id: 'lesson-zh-1-1',
          lesson_number: 1,
          title: '精准声调与点餐问路 (Tones & Practical Situations)',
          description: 'Master the four tones in combination while asking directions and ordering authentic dishes.',
          type: 'speaking',
          content: {
            vocabulary: [
              { term: '请问', phonetic: 'Qǐngwèn', translation: 'Excuse me, may I ask...', example: '请问，图书馆怎么走？' },
              { term: '推荐', phonetic: 'Tuījiàn', translation: 'To recommend; recommendation', example: '你能推荐一道特色菜吗？' },
              { term: '客气', phonetic: 'Kèqi', translation: 'Polite, courteous', example: '别客气，这是我应该做的。' }
            ],
            grammar: {
              rule: 'Measure Words (量词) with Demonstratives',
              explanation: 'In Chinese, a measure word is mandatory between a number or demonstrative (这/那) and a noun.',
              formula: '这 / 那 / 数量词 + 量词 + 名词',
              examples: [
                '这本书 (Zhè běn shū) - This book',
                '两个苹果 (Liǎng gè píngguǒ) - Two apples'
              ]
            },
            dialogue: [
              { speaker: 'Master Li Chengyu', text: '你好！欢迎来到中文发音工坊。请注意第3声变调！' },
              { speaker: 'Learner', text: '老师好！请问“你好”里的“你”是不是读第二声？' },
              { speaker: 'Master Li Chengyu', text: '太棒了！两个第三声连在一起时，前一个变成第二声：Ní hǎo。' }
            ],
            exercises: [
              {
                id: 'ex-zh-1',
                type: 'multiple_choice',
                prompt: '选择正确的量词：“我买了一____书。”',
                options: ['个 (gè)', '本 (běn)', '只 (zhī)', '张 (zhāng)'],
                correctIndex: 1,
                explanation: '书籍使用量词“本 (běn)”。'
              }
            ],
            speakingPrompt: '清晰朗读并注意声调：“请问去大学怎么走？谢谢您！”',
            writingPrompt: '用中文写一句话，表达你想学习更多汉字的愿望。',
            quiz: [
              {
                question: '当两个第三声的汉字连续出现时（如“你好”），第一个字应该发什么声调？',
                options: ['第一声', '第二声', '第四声', '轻声'],
                correctIndex: 1
              }
            ]
          }
        }
      ]
    }
  ];

  const insertUnit = db.prepare(`
    INSERT OR REPLACE INTO curriculum_units (id, course_id, unit_number, title, topic, objective, grammar_focus, vocab_theme)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertLesson = db.prepare(`
    INSERT OR REPLACE INTO lessons (id, unit_id, lesson_number, title, description, type, content_json, xp_reward)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const u of units) {
    insertUnit.run(u.id, u.course_id, u.unit_number, u.title, u.topic, u.objective, u.grammar_focus, u.vocab_theme);
    for (const l of u.lessons) {
      insertLesson.run(l.id, u.id, l.lesson_number, l.title, l.description, l.type, JSON.stringify(l.content), 50);
    }
  }
}

function seedInitialVocab(db: DatabaseSync, userId: string) {
  const defaultVocab = [
    { id: 'v1', term: 'Unequivocal', phonetic: '/ˌʌn.ɪˈkwɪv.ə.kəl/', translation: 'Clear, unambiguous', example: 'An unequivocal commitment.', example_trans: 'ایک غیر مبہم عزم۔', lang: 'en' },
    { id: 'v2', term: 'نوازش', phonetic: 'Nawazish', translation: 'Grace, kindness', example: 'آپ کی ذرہ نوازی کا شکریہ۔', example_trans: 'Thank you for your kind grace.', lang: 'ur' },
    { id: 'v3', term: 'Incontournable', phonetic: '/ɛ̃.kɔ̃.tuʁ.nabl/', translation: 'Essential, unavoidable', example: 'Une étape incontournable.', example_trans: 'An indispensable step.', lang: 'fr' },
    { id: 'v4', term: '推荐', phonetic: 'Tuījiàn', translation: 'To recommend', example: '请推荐一道菜。', example_trans: 'Please recommend a dish.', lang: 'zh' },
    { id: 'v5', term: 'ممنون', phonetic: 'Mamnoon', translation: 'Grateful, thankful', example: 'ہم آپ کے بے حد ممنون ہیں۔', example_trans: 'We are extremely grateful to you.', lang: 'ur' }
  ];

  const insertVocab = db.prepare(`
    INSERT OR IGNORE INTO vocab_items (id, user_id, language_code, term, phonetic, translation, example_sentence, example_translation, box, ease_factor, interval_days, repetitions, next_review_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toISOString();
  for (const v of defaultVocab) {
    insertVocab.run(v.id, userId, v.lang, v.term, v.phonetic, v.translation, v.example, v.example_trans, 1, 2.5, 1, 0, now);
  }
}
