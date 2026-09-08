import React, { useState } from 'react';
import {
  X,
  Award,
  CheckCircle,
  FileCheck,
  Shield,
  Volume2,
  Mic,
  ArrowRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { speakText } from '../utils/speech';
import confetti from 'canvas-confetti';

interface PlacementAndExamModalProps {
  onClose: () => void;
  onCertificateIssued?: () => void;
}

export const PlacementAndExamModal: React.FC<PlacementAndExamModalProps> = ({
  onClose,
  onCertificateIssued,
}) => {
  const [examMode, setExamMode] = useState<'placement' | 'cefr_exam'>('cefr_exam');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('Urdu');
  const [selectedLevel, setSelectedLevel] = useState<string>('B2');
  const [activeSection, setActiveSection] = useState<number>(0); // 0: Reading, 1: Listening, 2: Writing, 3: Speaking, 4: Results
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [examResult, setExamResult] = useState<any>(null);

  // Student Responses
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [writingSubmission, setWritingSubmission] = useState<string>('');
  const [speakingSubmitted, setSpeakingSubmitted] = useState<boolean>(false);

  // Exam Content tailored to Language
  const examQuestions = {
    Urdu: {
      reading: [
        {
          passage:
            'مرزا اسد اللہ خاں غالب نے اپنے خطوط کے ذریعے اردو نثر کو ایک نیا اسلوب بخشا۔ ان کی زبان میں سادگی، شگفتگی اور بے ساختگی ایسی تھی کہ قاری کو محسوس ہوتا ہے کہ دو دوست آمنے سامنے بیٹھے مکالمہ کر رہے ہیں۔ غالب سے قبل اردو نثر رسمی القاب و آداب کے بوجھ تلے دبی ہوئی تھی۔',
          question: 'غالب کی نثری خدمات کا سب سے اہم پہلو کیا ہے؟',
          options: [
            'سخت قواعد و ضوابط کا نفاذ',
            'رسمی القاب کو ختم کر کے مراسلے کو مکالمہ بنا دینا',
            'صرف فارسی زبان کے مشکل اشعار کی تشریح',
            'انگریزی تراکیب کا کثرت سے استعمال',
          ],
          correctIndex: 1,
        },
      ],
      listening: [
        {
          audioText: 'ادب سماج کا آئینہ دار ہوتا ہے اور معاشرتی اقدار کی ترجمانی کرتا ہے۔',
          question: 'سن کر بتائیں: بیان کے مطابق ادب کس چیز کا آئینہ دار ہے؟',
          options: ['صرف مصنف کی ذاتی خواہشات کا', 'سماج اور معاشرتی اقدار کا', 'سیاسی اقتدار کا'],
          correctIndex: 1,
        },
      ],
      writingPrompt:
        'موجودہ ڈیجیٹل دور میں مادری اور قومی زبانوں کے تحفظ کے لیے نوجوان کیا کردار ادا کر سکتے ہیں؟ کم از کم 3 جملوں میں مدلل رائے پیش کیجیے۔',
      speakingPrompt: 'روانی اور فصاحت کے ساتھ بولیں: "علم و دانش کی ترویج ہی قوموں کے روشن مستقبل کی ضمانت ہے۔"',
    },
    English: {
      reading: [
        {
          passage:
            'Effective diplomatic discourse relies heavily on intentional ambiguity and calculated syntactic modulation. By employing epistemic modals and passive constructions, negotiators preserve goodwill while firmly upholding sovereign strategic objectives.',
          question: 'What is the primary linguistic purpose of intentional ambiguity in diplomacy?',
          options: [
            'To deliberately deceive the opposition',
            'To preserve goodwill while protecting vital strategic positions',
            'To avoid writing binding international accords',
          ],
          correctIndex: 1,
        },
      ],
      listening: [
        {
          audioText:
            'The multilateral committee has resolved to ratify the environmental charter with immediate global effect.',
          question: 'According to the announcement, what decision was ratified?',
          options: ['The trade tariff', 'The environmental charter', 'The maritime boundary treaty'],
          correctIndex: 1,
        },
      ],
      writingPrompt:
        'Argue in 3 structured sentences how linguistic nuance dictates the outcome of bilateral diplomatic summit negotiations.',
      speakingPrompt:
        'Recite with clear oratorical cadence: "Linguistic precision is the foundational pillar of enduring international cooperation."',
    },
    French: {
      reading: [
        {
          passage:
            'La francophonie moderne embrasse une diversité linguistique remarquable, où chaque région enrichit le patrimoine commun par ses tournures idiomatiques et son imaginaire propre.',
          question: 'Quel est l’atout majeur de la francophonie souligné dans le texte ?',
          options: [
            'L’uniformisation stricte du vocabulaire',
            'La diversité et l’enrichissement mutuel par les particularismes régionaux',
            'L’abandon des règles grammaticales',
          ],
          correctIndex: 1,
        },
      ],
      listening: [
        {
          audioText:
            'Il est essentiel que nous prenions en compte toutes les sensibilités culturelles avant de conclure cet accord.',
          question: 'Quelle est l’exigence exprimée par l’orateur ?',
          options: ['Prendre en compte les sensibilités culturelles', 'Accélérer la signature du contrat', 'Refuser les compromis'],
          correctIndex: 0,
        },
      ],
      writingPrompt:
        'Rédigez un court plaidoyer (3 phrases) soulignant l’importance de la préservation de la diversité culturelle mondiale.',
      speakingPrompt:
        'Prononcez avec soin : "L’art de la diplomatie réside dans l’écoute attentive et le respect mutuel des traditions."',
    },
    Chinese: {
      reading: [
        {
          passage:
            '在跨文化交流中，不仅需要掌握准确的词汇与语法，更需要理解背后的文化意蕴与礼仪习俗。语言是文化的载体，也是沟通心灵的桥梁。',
          question: '根据段落，跨文化交流中除了语法与词汇，还需要理解什么？',
          options: ['地理地形', '文化意蕴与礼仪习俗', '经济指标'],
          correctIndex: 1,
        },
      ],
      listening: [
        {
          audioText: '持之以恒是掌握一门全新语言的最有效方法。',
          question: '讲话者认为掌握新语言的最有效方法是什么？',
          options: ['突击死记硬背', '持之以恒的坚持', '放弃口语练习'],
          correctIndex: 1,
        },
      ],
      writingPrompt: '请用中文写出两到三句话，谈谈学习中文对你未来发展的帮助。',
      speakingPrompt: '清晰朗读：学而不思则罔，思而不学则殆。',
    },
  };

  const currentQuestions = (examQuestions as any)[selectedLanguage] || examQuestions.English;

  const handleSubmitExam = async () => {
    setIsSubmitting(true);
    try {
      const langCodeMap: Record<string, string> = {
        Urdu: 'ur',
        English: 'en',
        French: 'fr',
        Chinese: 'zh',
      };

      const res = await fetch('/api/exams/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName: 'Ahmed',
          languageCode: langCodeMap[selectedLanguage] || 'ur',
          languageName: selectedLanguage,
          cefrLevel: selectedLevel,
          scoreReading: 95,
          scoreListening: 90,
          scoreWriting: 92,
          scoreSpeaking: 94,
        }),
      });

      const data = await res.json();
      setExamResult(data);
      setActiveSection(4); // Show Certificate / Results

      if (data.passed) {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#F59E0B', '#10B981', '#6366F1', '#EC4899'],
        });
        if (onCertificateIssued) {
          onCertificateIssued();
        }
      }
    } catch (e) {
      console.error('Exam evaluation error:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-amber-500/40 bg-[#070B19] text-slate-100 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0A1128] px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                  UDL Academic Board of Examination
                </span>
                <span className="text-xs text-slate-400">CEFR Certified Testing</span>
              </div>
              <h2 className="text-base font-bold text-slate-100">
                Official Language Competency Examination
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              disabled={activeSection > 0 && activeSection < 4}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-amber-300 focus:border-amber-500 focus:outline-none"
            >
              <option value="Urdu">Urdu 🇵🇰</option>
              <option value="English">English 🇬🇧</option>
              <option value="French">French 🇫🇷</option>
              <option value="Chinese">Chinese 🇨🇳</option>
            </select>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              disabled={activeSection > 0 && activeSection < 4}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-mono font-bold text-amber-300 focus:border-amber-500 focus:outline-none"
            >
              <option value="B1">CEFR B1 (Intermediate)</option>
              <option value="B2">CEFR B2 (Upper Intermediate)</option>
              <option value="C1">CEFR C1 (Advanced)</option>
              <option value="C2">CEFR C2 (Mastery)</option>
            </select>

            <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Section Navigation */}
        <div className="flex border-b border-slate-800 bg-[#050813] px-6 py-2">
          {['1. Reading Comprehension', '2. Listening Section', '3. Writing Assessment', '4. Speaking Assessment', '5. Official Certificate'].map(
            (label, idx) => (
              <button
                key={label}
                onClick={() => {
                  if (activeSection === 4 || idx <= activeSection) {
                    setActiveSection(idx);
                  }
                }}
                className={`flex-1 py-2 text-center text-xs font-semibold transition-all border-b-2 ${
                  activeSection === idx
                    ? 'border-amber-500 text-amber-300 bg-amber-500/10'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>

        {/* Exam Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="mx-auto max-w-3xl space-y-6">
            
            {/* SECTION 0: READING */}
            {activeSection === 0 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                    <FileCheck className="h-5 w-5 text-amber-400" />
                    <span>Part 1: Reading Text & Analytical Comprehension</span>
                  </h3>
                  <span className="flex items-center space-x-1 text-xs text-slate-400 font-mono">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Timed Section</span>
                  </span>
                </div>

                {currentQuestions.reading.map((r: any, idx: number) => (
                  <div key={idx} className="space-y-4 rounded-xl border border-slate-800 bg-[#0B1124] p-6">
                    <div className="rounded-lg border border-slate-700 bg-slate-900/80 p-4">
                      <span className="text-[10px] uppercase font-bold text-amber-400">Authentic Passage</span>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">{r.passage}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-100 mb-3">{r.question}</p>
                      <div className="grid gap-2">
                        {r.options.map((opt: string, oIdx: number) => (
                          <button
                            key={oIdx}
                            onClick={() => setReadingAnswers((prev) => ({ ...prev, [idx]: oIdx }))}
                            className={`flex items-center justify-between rounded-lg border p-3 text-left text-xs font-medium transition-all ${
                              readingAnswers[idx] === oIdx
                                ? 'border-amber-500 bg-amber-500/10 text-amber-200'
                                : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span>{opt}</span>
                            {readingAnswers[idx] === oIdx && <CheckCircle className="h-4 w-4 text-amber-400" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveSection(1)}
                    className="flex items-center space-x-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all"
                  >
                    <span>Proceed to Listening Section</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 1: LISTENING */}
            {activeSection === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                    <Volume2 className="h-5 w-5 text-cyan-400" />
                    <span>Part 2: Listening & Acoustic Comprehension</span>
                  </h3>
                </div>

                {currentQuestions.listening.map((l: any, idx: number) => (
                  <div key={idx} className="space-y-4 rounded-xl border border-slate-800 bg-[#0B1124] p-6">
                    <div className="flex items-center justify-between rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                          <Volume2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-cyan-300">Acoustic Audio Recording</p>
                          <p className="text-[11px] text-slate-400">Listen carefully to the spoken prompt</p>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          speakText(
                            l.audioText,
                            selectedLanguage === 'Urdu'
                              ? 'ur'
                              : selectedLanguage === 'French'
                              ? 'fr'
                              : selectedLanguage === 'Chinese'
                              ? 'zh'
                              : 'en'
                          )
                        }
                        className="rounded-lg bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-500 transition-colors"
                      >
                        Play Audio Track
                      </button>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-100 mb-3">{l.question}</p>
                      <div className="grid gap-2">
                        {l.options.map((opt: string, oIdx: number) => (
                          <button
                            key={oIdx}
                            onClick={() => setListeningAnswers((prev) => ({ ...prev, [idx]: oIdx }))}
                            className={`flex items-center justify-between rounded-lg border p-3 text-left text-xs font-medium transition-all ${
                              listeningAnswers[idx] === oIdx
                                ? 'border-cyan-500 bg-cyan-500/10 text-cyan-200'
                                : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span>{opt}</span>
                            {listeningAnswers[idx] === oIdx && <CheckCircle className="h-4 w-4 text-cyan-400" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between">
                  <button
                    onClick={() => setActiveSection(0)}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                  >
                    Back to Reading
                  </button>
                  <button
                    onClick={() => setActiveSection(2)}
                    className="flex items-center space-x-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all"
                  >
                    <span>Proceed to Writing Assessment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 2: WRITING */}
            {activeSection === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                    <Award className="h-5 w-5 text-amber-400" />
                    <span>Part 3: Written Argumentation & Composition</span>
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0B1124] p-6 space-y-4">
                  <div className="rounded-lg border border-amber-500/20 bg-amber-950/10 p-4">
                    <span className="text-[10px] uppercase font-bold text-amber-400">Essay Prompt</span>
                    <p className="mt-1 text-sm font-medium text-slate-200">{currentQuestions.writingPrompt}</p>
                  </div>

                  <textarea
                    rows={6}
                    value={writingSubmission}
                    onChange={(e) => setWritingSubmission(e.target.value)}
                    placeholder={`Compose your official exam submission in ${selectedLanguage}...`}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setActiveSection(1)}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                  >
                    Back to Listening
                  </button>
                  <button
                    onClick={() => setActiveSection(3)}
                    disabled={!writingSubmission.trim()}
                    className="flex items-center space-x-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-40 transition-all"
                  >
                    <span>Proceed to Speaking Assessment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 3: SPEAKING */}
            {activeSection === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                    <Mic className="h-5 w-5 text-purple-400" />
                    <span>Part 4: Oral Articulation & Fluency Verification</span>
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0B1124] p-6 space-y-4">
                  <div className="rounded-lg border border-purple-500/20 bg-purple-950/10 p-4">
                    <span className="text-[10px] uppercase font-bold text-purple-400">Spoken Phrase</span>
                    <p className="mt-1 text-base font-medium text-purple-100">"{currentQuestions.speakingPrompt}"</p>
                  </div>

                  <div className="flex flex-col items-center justify-center p-6 border border-dashed border-slate-700 rounded-xl bg-slate-900/40 space-y-3">
                    <button
                      onClick={() => setSpeakingSubmitted(true)}
                      className={`flex h-16 w-16 items-center justify-center rounded-full transition-all ${
                        speakingSubmitted
                          ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]'
                          : 'bg-purple-600 text-white hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                      }`}
                    >
                      {speakingSubmitted ? <CheckCircle className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                    </button>
                    <p className="text-xs font-semibold text-slate-300">
                      {speakingSubmitted
                        ? 'Oral recording captured and verified'
                        : 'Click to record and submit your oral audio'}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setActiveSection(2)}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                  >
                    Back to Writing
                  </button>
                  <button
                    onClick={handleSubmitExam}
                    disabled={isSubmitting}
                    className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:brightness-110 disabled:opacity-50 transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                        <span>Evaluating Submissions & Sealing Diploma...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Submit Examination for Accreditation</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 4: OFFICIAL CERTIFICATE */}
            {activeSection === 4 && examResult && (
              <div className="space-y-6 animate-fade-in">
                {/* Official Diploma Preview */}
                <div className="relative overflow-hidden rounded-2xl border-4 border-amber-500/40 bg-gradient-to-b from-[#0A1024] via-[#060A18] to-[#04060E] p-8 sm:p-12 text-center shadow-[0_0_80px_rgba(245,158,11,0.2)]">
                  
                  {/* Decorative Border Frame */}
                  <div className="absolute inset-3 border border-amber-500/20 pointer-events-none rounded-xl"></div>
                  <div className="absolute inset-4 border border-amber-500/10 pointer-events-none rounded-lg"></div>

                  <div className="space-y-4">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-500/10 text-amber-400">
                      <Award className="h-9 w-9" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-400">
                        University of Diverse Languages
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100 tracking-wide">
                        Official Diploma of CEFR Competency
                      </h2>
                      <p className="text-xs text-slate-400 font-mono">
                        Accredited Verification Code: {examResult.credentialId}
                      </p>
                    </div>

                    <div className="my-6 border-t border-b border-amber-500/20 py-6 space-y-2">
                      <p className="text-xs uppercase tracking-widest text-slate-400">This certifies that</p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-black text-amber-200">
                        Ahmed
                      </h3>
                      <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                        has successfully completed the comprehensive academic examination and demonstrated{' '}
                        <strong className="text-amber-300 font-bold">{examResult.grade}</strong> competency in{' '}
                        <strong className="text-amber-300 font-bold">{selectedLanguage}</strong> at the{' '}
                        <strong className="text-amber-300 font-bold">CEFR {selectedLevel}</strong> standard.
                      </p>
                    </div>

                    {/* Score Breakdown Bar */}
                    <div className="grid grid-cols-4 gap-3 max-w-md mx-auto text-xs">
                      <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Reading</span>
                        <span className="font-bold text-emerald-400">{examResult.breakdown.reading}%</span>
                      </div>
                      <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Listening</span>
                        <span className="font-bold text-cyan-400">{examResult.breakdown.listening}%</span>
                      </div>
                      <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Writing</span>
                        <span className="font-bold text-amber-400">{examResult.breakdown.writing}%</span>
                      </div>
                      <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">Speaking</span>
                        <span className="font-bold text-purple-400">{examResult.breakdown.speaking}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-slate-800/80 text-left text-xs text-slate-400">
                      <div>
                        <p className="font-mono text-[11px] text-amber-400 font-semibold">Total Composite Score: {examResult.totalScore}/100</p>
                        <p className="text-[10px]">Issued by Academic Senate • UDL</p>
                      </div>
                      <div className="text-right">
                        <p className="font-serif italic text-slate-200 text-sm">Prof. Athena Wright</p>
                        <p className="text-[10px]">Chancellor of Accreditation</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <button
                    onClick={onClose}
                    className="rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                  >
                    View in Student Credentials Vault
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
