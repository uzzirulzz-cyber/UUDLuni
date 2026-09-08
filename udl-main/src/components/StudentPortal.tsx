import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Users, 
  MessageSquare, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Flame, 
  CheckCircle2, 
  Clock, 
  Play, 
  ArrowRight, 
  Sparkles, 
  X, 
  Compass,
  ChevronRight,
  Volume2,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentProfile, Course } from '../types';
import { COURSES } from '../data/universityData';

interface StudentPortalProps {
  student: StudentProfile;
  onClose: () => void;
  onOpenAITutor: () => void;
  onLogout: () => void;
  onOpenClassroom?: (lessonId: string) => void;
  onOpenRoleplay?: () => void;
  onOpenVocab?: () => void;
  onOpenExam?: () => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  student: initialStudent,
  onClose,
  onOpenAITutor,
  onLogout,
  onOpenClassroom,
  onOpenRoleplay,
  onOpenVocab,
  onOpenExam,
}) => {
  const [student, setStudent] = useState<StudentProfile>(initialStudent);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'certificates' | 'community' | 'settings'>('dashboard');
  const [activeLessonModal, setActiveLessonModal] = useState<boolean>(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [currentProgress, setCurrentProgress] = useState(initialStudent.overallProgressPercent);

  // Sync profile from real SQLite DB
  useEffect(() => {
    fetch('/api/user/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.name) {
          setStudent((prev) => ({
            ...prev,
            name: data.name,
            studyStreakDays: data.streakDays || prev.studyStreakDays,
            certificatesCount: data.certificatesCount || prev.certificatesCount,
            enrolledCoursesCount: data.enrolledCoursesCount || prev.enrolledCoursesCount,
            certificates: data.certificates ? data.certificates.map((c: any) => ({
              id: c.id,
              title: c.title,
              language: c.language,
              issueDate: c.issuedAt,
              grade: c.grade,
              credentialId: c.credentialId,
            })) : prev.certificates,
          }));
        }
      })
      .catch((err) => console.warn('Sync profile error:', err));
  }, []);

  const handleCompleteQuiz = () => {
    setQuizSubmitted(true);
    if (quizAnswer === 1) {
      confetti({ particleCount: 50, spread: 60 });
      setCurrentProgress((prev) => Math.min(100, prev + 2));
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'certificates', label: 'My Certificates', icon: Award },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="fixed inset-0 z-50 flex bg-[#040814]/95 backdrop-blur-xl overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex w-64 flex-col justify-between border-r border-amber-500/20 bg-[#060C1B] p-4 text-slate-300">
        <div>
          {/* University Crest Header */}
          <div className="flex items-center space-x-3 px-2 py-3 border-b border-slate-800">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center">
              <img 
                src="/logo.png" 
                alt="UDL Logo" 
                referrerPolicy="no-referrer"
                className="h-10 w-10 object-contain filter drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
              />
            </div>
            <div>
              <p className="font-heading text-xs font-bold text-amber-300">UDL PORTAL</p>
              <p className="text-[10px] text-slate-400">Student Academic Suite</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 flex flex-col space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`flex items-center space-x-3 rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Controls */}
        <div className="border-t border-slate-800 pt-4 space-y-1">
          <button
            onClick={onOpenAITutor}
            className="flex w-full items-center space-x-3 rounded-xl px-3 py-2.5 text-xs font-bold text-cyan-300 bg-cyan-950/30 border border-cyan-500/30 hover:bg-cyan-900/40 transition"
          >
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span>Athena AI Assistant</span>
          </button>

          <button
            onClick={() => alert('Our 24/7 Academic Support Desk is active. Email: support@mudl.edu')}
            className="flex w-full items-center space-x-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:text-white"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Help & Support</span>
          </button>

          <button
            onClick={onLogout}
            className="flex w-full items-center space-x-3 rounded-xl px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto">
        
        {/* Top App Header */}
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800 bg-[#060C1B]/90 px-6 backdrop-blur">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              {activeTab.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenAITutor}
              className="flex items-center space-x-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3 py-1 text-xs text-cyan-300"
            >
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>AI Tutor</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center space-x-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300 hover:text-white transition"
            >
              <span>Exit Portal</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 max-w-6xl mx-auto w-full">
          
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Welcome Banner Card */}
              <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-[#0e1d44] via-[#091533] to-[#060D20] p-6 shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div>
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 uppercase">
                      STUDENT ACADEMIC ID: {student.id}
                    </span>
                    <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-white">
                      Welcome back, {student.name}!
                    </h2>
                    <p className="mt-1 text-xs text-slate-300">
                      Keep going! You're doing great. 3 assignments due this week.
                    </p>
                  </div>

                  {/* Circular Overall Progress */}
                  <div className="flex items-center space-x-4">
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-500/20 bg-[#060C1B]">
                      {/* SVG Ring */}
                      <svg className="absolute inset-0 h-full w-full -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="#0B132B"
                          strokeWidth="6"
                          fill="none"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="#F59E0B"
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray={213}
                          strokeDashoffset={213 - (213 * currentProgress) / 100}
                          strokeLinecap="round"
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <span className="font-heading text-base font-bold text-amber-300">
                        {currentProgress}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">Overall Progress</span>
                      <span className="text-[11px] text-slate-400">Curriculum Completion</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Metric Badges Row */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-4 text-left">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <BookOpen className="h-4 w-4 text-amber-400" />
                    <span>Courses Enrolled</span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-bold text-white">
                    {student.enrolledCoursesCount}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-4 text-left">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Completed</span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-bold text-white">
                    {student.completedCoursesCount}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-4 text-left">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <Flame className="h-4 w-4 text-amber-500 animate-pulse" />
                    <span>Study Streak</span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-bold text-amber-400">
                    {student.studyStreakDays} days 🔥
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-4 text-left">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span>Certificates</span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-bold text-white">
                    {student.certificatesCount}
                  </p>
                </div>
              </div>

              {/* Continue Learning & Today's Lesson Spotlight */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                
                {/* Continue Learning List (7 Cols) */}
                <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#070F22] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading text-base font-bold text-white">
                      Continue Learning
                    </h3>
                    <button
                      onClick={() => setActiveTab('courses')}
                      className="text-xs font-bold text-amber-400 hover:underline"
                    >
                      View All Courses ➔
                    </button>
                  </div>

                  <div className="space-y-4">
                    {student.enrolledCourses.map((c) => (
                      <div
                        key={c.courseId}
                        className="group rounded-xl border border-slate-800/80 bg-[#09132A] p-3.5 transition hover:border-amber-500/40"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2">
                            <span className="text-base">{c.flag}</span>
                            <span className="font-bold text-white">{c.title}</span>
                            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-amber-300">
                              {c.level}
                            </span>
                          </div>
                          <span className="font-bold text-amber-400">{c.progressPercent}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
                            style={{ width: `${c.progressPercent}%` }}
                          ></div>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="truncate max-w-[280px]">{c.currentLesson}</span>
                          <button
                            onClick={() => {
                              const targetLessonId = c.courseId.includes('ur') ? 'lesson-ur-1-1' : 'lesson-en-1-1';
                              if (onOpenClassroom) {
                                onOpenClassroom(targetLessonId);
                              } else {
                                setActiveLessonModal(true);
                              }
                            }}
                            className="text-amber-400 hover:text-amber-300 font-semibold"
                          >
                            Resume Lesson ➔
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Today's Lesson Spotlight (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-gradient-to-b from-[#0e1d44] to-[#070F22] p-5 shadow-xl">
                  <div>
                    <span className="rounded-full bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 uppercase">
                      TODAY'S PRIORITY LESSON
                    </span>

                    <h4 className="mt-3 font-heading text-lg font-bold text-white">
                      Urdu Adab & Nuance — Lesson 1: آدابِ گفتگو اور صیغہ احترام
                    </h4>

                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      Master formal high-register conversational etiquette, honorific plurals, and nuanced speech with Dr. Tariq Al-Hashimi.
                    </p>

                    <div className="mt-4 flex items-center space-x-3 text-xs text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                        <span>Interactive Classroom</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                        <span>AI Speech & Writing Evaluator</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => {
                        if (onOpenClassroom) {
                          onOpenClassroom('lesson-ur-1-1');
                        } else {
                          setActiveLessonModal(true);
                        }
                      }}
                      className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2.5 text-xs font-bold text-slate-950 shadow-md hover:brightness-110 active:scale-95 transition"
                    >
                      <Play className="h-3.5 w-3.5 fill-slate-950" />
                      <span>Launch Interactive Lesson ➔</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* 3 Interactive AI Tools Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  onClick={onOpenRoleplay}
                  className="cursor-pointer rounded-2xl border border-purple-500/30 bg-[#0C1226] p-4 hover:border-purple-400 hover:bg-[#101833] transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-xl">
                      🎙️
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Live AI Teacher Roleplay</h4>
                      <p className="text-[11px] text-slate-400">Fluency, speech & live grammar checks</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={onOpenVocab}
                  className="cursor-pointer rounded-2xl border border-emerald-500/30 bg-[#0C1226] p-4 hover:border-emerald-400 hover:bg-[#101833] transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-xl">
                      🧠
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Spaced Repetition (SRS)</h4>
                      <p className="text-[11px] text-slate-400">Leitner 5-box memory retention deck</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={onOpenExam}
                  className="cursor-pointer rounded-2xl border border-amber-500/30 bg-[#0C1226] p-4 hover:border-amber-400 hover:bg-[#101833] transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-xl">
                      📜
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Official CEFR Examination</h4>
                      <p className="text-[11px] text-slate-400">Accredited testing & verified diploma</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Assistant Callout Strip */}
              <div
                onClick={onOpenAITutor}
                className="group cursor-pointer flex items-center justify-between rounded-2xl border border-cyan-500/30 bg-[#061226] p-4 transition hover:border-cyan-400 hover:bg-[#081730]"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      AI Language Assistant · Online
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Ask anything: speech practice, translation, grammar breakdown, and HSK/CEFR oral drill.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>Launch Athena</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>

            </div>
          )}

          {/* My Courses View */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-white">My Enrolled Language Courses</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {student.enrolledCourses.map((c) => (
                  <div key={c.courseId} className="rounded-2xl border border-slate-800 bg-[#070F22] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{c.flag} {c.title}</span>
                      <span className="text-xs text-amber-400 font-bold">{c.progressPercent}% Completed</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{c.currentLesson}</p>
                    <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: `${c.progressPercent}%` }}></div>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        onClick={() => setActiveLessonModal(true)}
                        className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                      >
                        Launch Lesson
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* My Certificates View */}
          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-white">Accredited Diplomas & Certificates</h3>
              <div className="rounded-2xl border border-amber-500/40 bg-[#070F22] p-6 max-w-xl">
                <div className="flex items-center space-x-3">
                  <Award className="h-8 w-8 text-amber-400" />
                  <div>
                    <h4 className="font-heading text-base font-bold text-white">Diploma in Advanced Academic English</h4>
                    <p className="text-xs text-slate-400">Issued: Aug 14, 2026 · CEFR C1 Level</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-300">
                  <span>Credential ID: <span className="font-mono text-amber-300">UDL-VERIFY-2026-ENG-8841</span></span>
                  <span className="text-emerald-400 font-bold">Grade: Distinction</span>
                </div>
              </div>
            </div>
          )}

          {/* Community View */}
          {activeTab === 'community' && (
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-white">UDL Student Discussion Forums</h3>
              <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-6 space-y-3">
                <p className="text-xs text-slate-300">Live channels active for Urdu Poetry, Mandarin HSK 4 Prep, French Phonetics Salon, and Business English Debate.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs">
                    <span className="font-bold text-amber-300">#english-diplomacy</span>
                    <p className="text-slate-400 mt-1">"How do we frame concessions in WTO treaty simulation?" — 14 active replies</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs">
                    <span className="font-bold text-amber-300">#urdu-adab</span>
                    <p className="text-slate-400 mt-1">"تحقیق: غالب کی شوخیِ تحریر اور استعارات" — 22 replies</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings View */}
          {activeTab === 'settings' && (
            <div className="space-y-4 max-w-lg">
              <h3 className="font-heading text-xl font-bold text-white">Account & Academic Settings</h3>
              <div className="rounded-2xl border border-slate-800 bg-[#070F22] p-6 space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400">Student Name</label>
                  <input type="text" readOnly value={student.name} className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-700 p-2 text-white" />
                </div>
                <div>
                  <label className="block text-slate-400">University Email</label>
                  <input type="text" readOnly value={student.email} className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-700 p-2 text-white" />
                </div>
                <div>
                  <label className="block text-slate-400">Selected Audio Dialect</label>
                  <select className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-700 p-2 text-white">
                    <option>International Received Pronunciation (British/Oxford)</option>
                    <option>Standard American Academic</option>
                    <option>Classical Urdu (Delhi/Lakhnavi)</option>
                    <option>Mandarin Putonghua (Beijing)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Interactive Mini Lesson Modal */}
      {activeLessonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-xl rounded-3xl border border-amber-500/40 bg-[#070F22] p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => {
                setActiveLessonModal(false);
                setQuizSubmitted(false);
                setQuizAnswer(null);
              }}
              className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
              ACTIVE LESSON PLAYER
            </span>
            <h3 className="font-heading text-xl font-bold text-white mt-1">
              Business English · Lesson 12: High-Stakes Negotiation
            </h3>

            <div className="my-4 rounded-xl border border-slate-800 bg-[#0A132C] p-4 text-xs text-slate-300 space-y-2">
              <p className="font-semibold text-amber-300">💡 Key Strategy: The Conditional Concession</p>
              <p className="italic">"We would be prepared to concede on the delivery timeline, <strong className="text-white">provided that</strong> the unit volume is contracted for 24 months."</p>
              <p className="text-slate-400 text-[11px]">Notice how "provided that" anchors commitment without sounding defensive.</p>
            </div>

            {/* Quick Practice Question */}
            <div className="mt-4">
              <p className="text-xs font-bold text-white mb-2">
                Knowledge Check: Which phrase expresses the highest degree of diplomatic firmness?
              </p>
              <div className="space-y-2 text-xs">
                {[
                  '1. "We definitely won\'t ever accept that price."',
                  '2. "I am afraid our current regulatory mandate leaves little room for flexibility on that clause."',
                  '3. "That proposal seems okayish but maybe change it."'
                ].map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuizAnswer(idx)}
                    className={`w-full text-left rounded-xl p-2.5 border transition ${
                      quizAnswer === idx
                        ? 'border-amber-400 bg-amber-500/20 text-white font-semibold'
                        : 'border-slate-800 bg-[#081126] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {quizSubmitted && (
              <div className={`mt-4 rounded-xl p-3 text-xs ${
                quizAnswer === 1
                  ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/40 border border-rose-500/40 text-rose-300'
              }`}>
                {quizAnswer === 1
                  ? '✓ Correct! Diplomatic language depersonalizes firmness using formal institutional framing.'
                  : 'Option 2 is the standard diplomatic register. Option 1 is too blunt.'}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-2">
              {!quizSubmitted ? (
                <button
                  disabled={quizAnswer === null}
                  onClick={handleCompleteQuiz}
                  className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={() => {
                    setActiveLessonModal(false);
                    setQuizSubmitted(false);
                  }}
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  Lesson Complete! Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
