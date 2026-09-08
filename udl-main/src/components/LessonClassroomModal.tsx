import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  Mic,
  MicOff,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Award,
  Send,
  RotateCcw,
  Check,
  Flame,
} from 'lucide-react';
import { DetailedLesson, SpeechEvaluationResult, WritingEvaluationResult } from '../types';
import { speakText, getSpeechRecognitionConstructor } from '../utils/speech';
import confetti from 'canvas-confetti';

interface LessonClassroomModalProps {
  lessonId: string;
  onClose: () => void;
  onCompleted?: (xpEarned: number) => void;
}

export const LessonClassroomModal: React.FC<LessonClassroomModalProps> = ({
  lessonId,
  onClose,
  onCompleted,
}) => {
  const [lesson, setLesson] = useState<DetailedLesson | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeStep, setActiveStep] = useState<number>(0); // 0: Vocab, 1: Grammar, 2: Dialogue, 3: Exercises, 4: Speaking, 5: Writing, 6: Quiz
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Exercises state
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, any>>({});
  const [exerciseFeedback, setExerciseFeedback] = useState<Record<string, { isCorrect: boolean; explanation: string }>>({});

  // Speaking state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [spokenTranscript, setSpokenTranscript] = useState<string>('');
  const [isEvaluatingSpeech, setIsEvaluatingSpeech] = useState<boolean>(false);
  const [speechResult, setSpeechResult] = useState<SpeechEvaluationResult | null>(null);

  // Writing state
  const [writingSubmission, setWritingSubmission] = useState<string>('');
  const [isEvaluatingWriting, setIsEvaluatingWriting] = useState<boolean>(false);
  const [writingResult, setWritingResult] = useState<WritingEvaluationResult | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [isSavingCompletion, setIsSavingCompletion] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  useEffect(() => {
    fetchLessonData();
  }, [lessonId]);

  const fetchLessonData = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/lessons/${lessonId}`);
      if (!res.ok) throw new Error('Lesson not found or failed to load');
      const data = await res.json();
      setLesson(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load lesson data.');
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { label: 'Vocabulary', icon: BookOpen },
    { label: 'Grammar', icon: Sparkles },
    { label: 'Dialogue', icon: Volume2 },
    { label: 'Exercises', icon: CheckCircle },
    { label: 'Speaking', icon: Mic },
    { label: 'Writing', icon: Send },
    { label: 'Mastery Quiz', icon: Award },
  ];

  // Speech Recognition Hook
  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) {
      alert('Speech recognition is not natively supported in this browser. You can type what you said below.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      const langMap: Record<string, string> = {
        en: 'en-US',
        ur: 'ur-PK',
        fr: 'fr-FR',
        zh: 'zh-CN',
      };
      recognition.lang = langMap[lesson?.languageCode || 'en'] || 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsRecording(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSpokenTranscript(transcript);
        setIsRecording(false);
      };
      recognition.onerror = (e: any) => {
        console.warn('Speech recognition error:', e);
        setIsRecording(false);
      };
      recognition.onend = () => setIsRecording(false);

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsRecording(false);
    }
  };

  const handleEvaluateSpeech = async () => {
    if (!spokenTranscript.trim() || !lesson?.content.speakingPrompt) return;
    setIsEvaluatingSpeech(true);
    try {
      const res = await fetch('/api/speech/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetPhrase: lesson.content.speakingPrompt,
          spokenTranscript,
          language: lesson.language,
        }),
      });
      const data = await res.json();
      setSpeechResult(data);
    } catch (e) {
      console.error('Speech evaluation failed', e);
    } finally {
      setIsEvaluatingSpeech(false);
    }
  };

  const handleEvaluateWriting = async () => {
    if (!writingSubmission.trim() || !lesson?.content.writingPrompt) return;
    setIsEvaluatingWriting(true);
    try {
      const res = await fetch('/api/writing/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: lesson.content.writingPrompt,
          text: writingSubmission,
          language: lesson.language,
        }),
      });
      const data = await res.json();
      setWritingResult(data);
    } catch (e) {
      console.error('Writing evaluation failed', e);
    } finally {
      setIsEvaluatingWriting(false);
    }
  };

  const handleCheckExercise = (ex: any) => {
    const userAns = exerciseAnswers[ex.id];
    let isCorrect = false;

    if (ex.type === 'multiple_choice') {
      isCorrect = userAns === ex.correctIndex;
    } else if (ex.type === 'fill_in_blank') {
      isCorrect = (userAns || '').trim().toLowerCase() === (ex.correctAnswer || '').trim().toLowerCase();
    } else if (ex.type === 'reorder') {
      isCorrect = (userAns || '').trim() === (ex.correctAnswer || '').trim();
    }

    setExerciseFeedback((prev) => ({
      ...prev,
      [ex.id]: {
        isCorrect,
        explanation: ex.explanation || (isCorrect ? 'Excellent! Perfectly answered.' : `Correct answer: ${ex.correctAnswer || ex.options?.[ex.correctIndex]}`),
      },
    }));
  };

  const handleCompleteQuiz = async () => {
    if (!lesson) return;
    let correctCount = 0;
    lesson.content.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    const calculatedScore = Math.round((correctCount / Math.max(1, lesson.content.quiz.length)) * 100);
    setQuizScore(calculatedScore);
    setQuizSubmitted(true);

    if (calculatedScore >= 60) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#10B981', '#06B6D4'],
      });

      setIsSavingCompletion(true);
      try {
        const res = await fetch(`/api/lessons/${lesson.id}/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ score: calculatedScore }),
        });
        const data = await res.json();
        setIsFinished(true);
        if (onCompleted) {
          onCompleted(data.xpEarned || 50);
        }
      } catch (err) {
        console.error('Failed to record lesson completion:', err);
      } finally {
        setIsSavingCompletion(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-[#070B19] text-slate-100 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-gradient-to-r from-slate-900/90 via-[#0a1128] to-slate-900/90 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-xl">
              📖
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                  {lesson?.language || 'Language'} • Lesson {lesson?.lessonNumber || 1}
                </span>
                <span className="text-xs text-slate-400">{lesson?.unitTitle}</span>
              </div>
              <h2 className="text-base font-bold text-slate-100 sm:text-lg">
                {lesson?.title || 'Loading Interactive Lesson...'}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>+{lesson?.xpReward || 50} XP</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stepper Navigation Bar */}
        <div className="flex overflow-x-auto border-b border-slate-800/60 bg-[#050813] px-6 py-2 scrollbar-none">
          <div className="flex space-x-2">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <button
                  key={s.label}
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                      : isPast
                      ? 'text-slate-300 hover:bg-slate-800/60'
                      : 'text-slate-500 hover:text-slate-400'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-amber-400' : isPast ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span>{s.label}</span>
                  {isPast && <Check className="h-3 w-3 text-emerald-400 ml-0.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Main Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {isLoading && (
            <div className="flex h-full flex-col items-center justify-center space-y-4">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500/20 border-t-amber-500"></div>
              <p className="text-sm text-slate-400">Loading curriculum pedagogical module...</p>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-red-500/30 bg-red-950/20 p-6 text-center text-red-200">
              <AlertCircle className="mx-auto h-8 w-8 text-red-400 mb-2" />
              <p className="font-semibold">{errorMsg}</p>
              <button
                onClick={fetchLessonData}
                className="mt-4 rounded-lg bg-red-600/30 border border-red-500/50 px-4 py-2 text-xs font-bold text-white hover:bg-red-600/50"
              >
                Retry
              </button>
            </div>
          )}

          {!isLoading && lesson && (
            <div className="mx-auto max-w-3xl space-y-6">
              
              {/* STEP 0: VOCABULARY */}
              {activeStep === 0 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-amber-400" />
                      <span>Essential High-Register Vocabulary</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Click the speaker icon to hear natural audio pronunciation via the browser speech engine.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-1">
                    {lesson.content.vocabulary.map((v, i) => (
                      <div
                        key={i}
                        className="flex flex-col sm:flex-row sm:items-center justify-between rounded-xl border border-slate-800 bg-[#0B1124] p-4 transition-all hover:border-amber-500/30"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-3">
                            <span className="text-lg font-bold text-amber-200">{v.term}</span>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-cyan-300 font-mono">
                              {v.phonetic}
                            </span>
                          </div>
                          <p className="text-sm text-slate-300 font-medium">{v.translation}</p>
                          <p className="text-xs text-slate-400 italic">"{v.example}"</p>
                        </div>
                        <div className="mt-3 sm:mt-0 flex items-center space-x-2">
                          <button
                            onClick={() => speakText(v.term, lesson.languageCode)}
                            className="flex items-center space-x-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60 transition-colors"
                          >
                            <Volume2 className="h-4 w-4" />
                            <span>Pronounce</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: GRAMMAR */}
              {activeStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-amber-400" />
                      <span>{lesson.content.grammar.rule}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Deep structural analysis and syntactic formulas for advanced fluency.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0B1124] p-5 space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">Explanation</h4>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                        {lesson.content.grammar.explanation}
                      </p>
                    </div>

                    {lesson.content.grammar.formula && (
                      <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-3">
                        <span className="text-[11px] font-bold uppercase text-cyan-400">Syntactic Formula</span>
                        <p className="mt-1 font-mono text-xs text-cyan-200">{lesson.content.grammar.formula}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Authentic Examples</h4>
                      <div className="space-y-2">
                        {lesson.content.grammar.examples.map((eg, idx) => (
                          <div key={idx} className="flex items-start space-x-3 rounded-lg bg-slate-900/60 p-3 border border-slate-800/80">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">
                              {idx + 1}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm text-slate-200 font-medium">{eg}</p>
                            </div>
                            <button
                              onClick={() => speakText(eg, lesson.languageCode)}
                              className="text-slate-400 hover:text-cyan-300 p-1"
                              title="Listen"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: DIALOGUE */}
              {activeStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <Volume2 className="h-5 w-5 text-cyan-400" />
                      <span>Contextual Dialogue</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Observe how native speakers integrate today’s vocabulary and grammar into dialogue.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {lesson.content.dialogue.map((turn, i) => {
                      const isTeacher = turn.speaker.includes('Prof') || turn.speaker.includes('Dr') || turn.speaker.includes('Master') || turn.speaker.includes('Teacher');
                      return (
                        <div
                          key={i}
                          className={`flex items-start space-x-3 rounded-xl border p-4 ${
                            isTeacher
                              ? 'border-amber-500/20 bg-gradient-to-r from-amber-950/20 to-[#0B1124]'
                              : 'border-cyan-500/20 bg-gradient-to-r from-cyan-950/20 to-[#0B1124]'
                          }`}
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-amber-300">
                            {turn.speaker.slice(0, 1)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-amber-400">{turn.speaker}</span>
                              <button
                                onClick={() => speakText(turn.text, lesson.languageCode)}
                                className="flex items-center space-x-1 text-[11px] text-cyan-400 hover:underline"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                                <span>Play</span>
                              </button>
                            </div>
                            <p className="mt-1 text-sm text-slate-200">{turn.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: EXERCISES */}
              {activeStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-emerald-400" />
                      <span>Interactive Pedagogical Drills</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Test your comprehension with automated real-time evaluation.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {lesson.content.exercises.map((ex) => {
                      const fb = exerciseFeedback[ex.id];
                      return (
                        <div key={ex.id} className="rounded-xl border border-slate-800 bg-[#0B1124] p-5 space-y-3">
                          <p className="text-sm font-semibold text-slate-200">{ex.prompt}</p>

                          {ex.type === 'multiple_choice' && ex.options && (
                            <div className="grid gap-2">
                              {ex.options.map((opt, oIdx) => (
                                <button
                                  key={oIdx}
                                  onClick={() => setExerciseAnswers((prev) => ({ ...prev, [ex.id]: oIdx }))}
                                  className={`flex items-center justify-between rounded-lg border p-3 text-left text-xs font-medium transition-all ${
                                    exerciseAnswers[ex.id] === oIdx
                                      ? 'border-amber-500 bg-amber-500/10 text-amber-200'
                                      : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {exerciseAnswers[ex.id] === oIdx && <Check className="h-4 w-4 text-amber-400" />}
                                </button>
                              ))}
                            </div>
                          )}

                          {ex.type === 'fill_in_blank' && (
                            <input
                              type="text"
                              value={exerciseAnswers[ex.id] || ''}
                              onChange={(e) =>
                                setExerciseAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }))
                              }
                              placeholder="Type your answer here..."
                              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                            />
                          )}

                          {ex.type === 'reorder' && ex.tokens && (
                            <div className="space-y-2">
                              <p className="text-xs text-slate-400">Tokens available: {ex.tokens.join(' | ')}</p>
                              <input
                                type="text"
                                value={exerciseAnswers[ex.id] || ''}
                                onChange={(e) =>
                                  setExerciseAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }))
                                }
                                placeholder="Arrange tokens into a full sentence..."
                                className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                              />
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-2">
                            <button
                              onClick={() => handleCheckExercise(ex)}
                              disabled={exerciseAnswers[ex.id] === undefined}
                              className="rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-bold text-slate-950 transition-all hover:bg-amber-400 disabled:opacity-40"
                            >
                              Check Answer
                            </button>

                            {fb && (
                              <div
                                className={`flex items-center space-x-2 text-xs font-semibold ${
                                  fb.isCorrect ? 'text-emerald-400' : 'text-red-400'
                                }`}
                              >
                                {fb.isCorrect ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                <span>{fb.explanation}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: SPEAKING */}
              {activeStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <Mic className="h-5 w-5 text-cyan-400" />
                      <span>Pronunciation & Speech Analysis Studio</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Read the target sentence aloud. Real AI phonetic evaluation compares acoustic accuracy, intonation, and completeness.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0B1124] p-6 space-y-5">
                    <div className="rounded-lg border border-amber-500/20 bg-amber-950/10 p-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Target Oral Sentence</span>
                      <p className="mt-1 text-base font-medium text-amber-100 leading-relaxed">
                        "{lesson.content.speakingPrompt || 'The exploration of diverse languages broadens our international horizons.'}"
                      </p>
                      <button
                        onClick={() => speakText(lesson.content.speakingPrompt || '', lesson.languageCode)}
                        className="mt-2 flex items-center space-x-1.5 text-xs font-semibold text-cyan-400 hover:underline"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>Listen to Native Audio Reference</span>
                      </button>
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-6 text-center">
                      <button
                        onClick={handleToggleRecord}
                        className={`flex h-16 w-16 items-center justify-center rounded-full transition-all ${
                          isRecording
                            ? 'bg-red-500 text-white animate-pulse shadow-[0_0_25px_rgba(239,68,68,0.5)]'
                            : 'bg-cyan-600 text-white hover:bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                        }`}
                      >
                        {isRecording ? <MicOff className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
                      </button>
                      <p className="mt-3 text-xs font-semibold text-slate-300">
                        {isRecording ? 'Listening... Speak clearly into your microphone' : 'Click to start recording voice'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-slate-400">Speech Recognized Transcript:</label>
                      <input
                        type="text"
                        value={spokenTranscript}
                        onChange={(e) => setSpokenTranscript(e.target.value)}
                        placeholder="Your spoken words will appear here (or type manually if mic is restricted)..."
                        className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={handleEvaluateSpeech}
                      disabled={!spokenTranscript.trim() || isEvaluatingSpeech}
                      className="flex items-center space-x-2 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-500 disabled:opacity-40 transition-all"
                    >
                      {isEvaluatingSpeech ? (
                        <>
                          <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Evaluating Speech Phonetics...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Submit for AI Speech Evaluation</span>
                        </>
                      )}
                    </button>

                    {speechResult && (
                      <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-5 space-y-4 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Phonetic Score Card</span>
                          <div className="flex items-center space-x-1">
                            <span className="text-2xl font-black text-amber-400">{speechResult.overallScore}</span>
                            <span className="text-xs text-slate-400">/ 100</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-lg bg-slate-900/60 p-2.5 border border-slate-800">
                            <span className="text-[10px] text-slate-400 uppercase">Accuracy</span>
                            <p className="text-sm font-bold text-emerald-400">{speechResult.accuracyScore}%</p>
                          </div>
                          <div className="rounded-lg bg-slate-900/60 p-2.5 border border-slate-800">
                            <span className="text-[10px] text-slate-400 uppercase">Fluency</span>
                            <p className="text-sm font-bold text-cyan-400">{speechResult.fluencyScore}%</p>
                          </div>
                          <div className="rounded-lg bg-slate-900/60 p-2.5 border border-slate-800">
                            <span className="text-[10px] text-slate-400 uppercase">Completeness</span>
                            <p className="text-sm font-bold text-purple-400">{speechResult.completenessScore}%</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-slate-300 font-medium">{speechResult.phonemeFeedback}</p>
                          <ul className="mt-2 list-disc list-inside text-xs text-slate-400 space-y-1">
                            {speechResult.tips.map((t, idx) => (
                              <li key={idx}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 5: WRITING */}
              {activeStep === 5 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <Send className="h-5 w-5 text-amber-400" />
                      <span>AI Academic Writing Coach</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Compose a structured response to the pedagogical challenge. Real AI assesses grammar, lexical diversity, cohesion, and CEFR level.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0B1124] p-6 space-y-4">
                    <div className="rounded-lg border border-amber-500/20 bg-amber-950/10 p-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Writing Prompt</span>
                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {lesson.content.writingPrompt || 'Write 3 sentences applying the grammar and vocabulary learned today.'}
                      </p>
                    </div>

                    <textarea
                      rows={4}
                      value={writingSubmission}
                      onChange={(e) => setWritingSubmission(e.target.value)}
                      placeholder={`Draft your composition in ${lesson.language}...`}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />

                    <button
                      onClick={handleEvaluateWriting}
                      disabled={!writingSubmission.trim() || isEvaluatingWriting}
                      className="flex items-center space-x-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-40 transition-all"
                    >
                      {isEvaluatingWriting ? (
                        <>
                          <div className="h-3 w-3 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                          <span>Grading Academic Submission...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Submit for Comprehensive AI Evaluation</span>
                        </>
                      )}
                    </button>

                    {writingResult && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-950/10 p-5 space-y-4 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-300">Examiner's Report</span>
                          <div className="flex items-center space-x-2">
                            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">
                              CEFR: {writingResult.estimatedCEFR}
                            </span>
                            <span className="text-lg font-bold text-slate-100">{writingResult.overallScore}/100</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2 text-center text-xs">
                          <div className="rounded bg-slate-900/60 p-2 border border-slate-800">
                            <span className="text-[10px] text-slate-400">Grammar</span>
                            <p className="font-bold text-cyan-300">{writingResult.grammarScore}%</p>
                          </div>
                          <div className="rounded bg-slate-900/60 p-2 border border-slate-800">
                            <span className="text-[10px] text-slate-400">Vocabulary</span>
                            <p className="font-bold text-amber-300">{writingResult.vocabScore}%</p>
                          </div>
                          <div className="rounded bg-slate-900/60 p-2 border border-slate-800">
                            <span className="text-[10px] text-slate-400">Cohesion</span>
                            <p className="font-bold text-emerald-300">{writingResult.cohesionScore}%</p>
                          </div>
                          <div className="rounded bg-slate-900/60 p-2 border border-slate-800">
                            <span className="text-[10px] text-slate-400">Nuance</span>
                            <p className="font-bold text-purple-300">{writingResult.nuanceScore}%</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-slate-300">Polished Native Version:</h4>
                          <p className="rounded-lg bg-slate-900 p-3 text-xs italic text-emerald-300 border border-slate-800">
                            "{writingResult.correctedVersion}"
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 6: QUIZ & MASTERY */}
              {activeStep === 6 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                      <Award className="h-5 w-5 text-amber-400" />
                      <span>Lesson Mastery Quiz</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Score at least 60% to officially complete this lesson and earn +{lesson.xpReward} XP.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {lesson.content.quiz.map((q, qIdx) => (
                      <div key={qIdx} className="rounded-xl border border-slate-800 bg-[#0B1124] p-5 space-y-3">
                        <p className="text-sm font-semibold text-slate-100">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="grid gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = quizAnswers[qIdx] === oIdx;
                            const isCorrect = q.correctIndex === oIdx;
                            return (
                              <button
                                key={oIdx}
                                disabled={quizSubmitted}
                                onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                                className={`flex items-center justify-between rounded-lg border p-3 text-left text-xs font-medium transition-all ${
                                  quizSubmitted
                                    ? isCorrect
                                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                                      : isSelected
                                      ? 'border-red-500 bg-red-500/10 text-red-300'
                                      : 'border-slate-800 text-slate-400'
                                    : isSelected
                                    ? 'border-amber-500 bg-amber-500/10 text-amber-200'
                                    : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                <span>{opt}</span>
                                {isSelected && <Check className="h-4 w-4 text-amber-400" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {!quizSubmitted ? (
                      <button
                        onClick={handleCompleteQuiz}
                        disabled={Object.keys(quizAnswers).length < lesson.content.quiz.length}
                        className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:brightness-110 disabled:opacity-40 transition-all"
                      >
                        Submit Quiz & Complete Lesson
                      </button>
                    ) : (
                      <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-6 text-center space-y-3 animate-fade-in">
                        <CheckCircle className="mx-auto h-12 w-12 text-emerald-400" />
                        <h4 className="text-base font-bold text-slate-100">
                          Quiz Completed: {quizScore}% Score!
                        </h4>
                        <p className="text-xs text-slate-300">
                          {isFinished
                            ? `Mastery verified! +${lesson.xpReward} XP has been credited to your academic profile in the database.`
                            : 'Saving completion record to database...'}
                        </p>
                        <button
                          onClick={onClose}
                          className="mt-2 rounded-lg bg-emerald-500 px-6 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                        >
                          Return to Academic Portal
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Modal Bottom Footer Stepper Controls */}
        <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#050813] px-6 py-3.5">
          <button
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
            disabled={activeStep === 0}
            className="flex items-center space-x-1.5 rounded-lg border border-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs text-slate-500 font-mono">
            Step {activeStep + 1} of {steps.length}
          </span>

          {activeStep < steps.length - 1 ? (
            <button
              onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
              className="flex items-center space-x-1.5 rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all"
            >
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              Close Classroom
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
