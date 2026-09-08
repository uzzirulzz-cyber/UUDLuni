import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  GraduationCap, 
  User, 
  Sparkles, 
  X, 
  Layers, 
  Award, 
  MessageSquare, 
  Brain, 
  ShieldAlert, 
  Phone, 
  Globe2, 
  ChevronRight,
  Headphones,
  CheckCircle2
} from 'lucide-react';

interface BottomNavBarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenClassroom: (lessonId?: string) => void;
  onOpenRoleplay: () => void;
  onOpenVocab: () => void;
  onOpenExam: () => void;
  onOpenAdmin: () => void;
  onOpenPortal: () => void;
  onOpenAssistant: () => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeSection,
  onNavigate,
  onOpenClassroom,
  onOpenRoleplay,
  onOpenVocab,
  onOpenExam,
  onOpenAdmin,
  onOpenPortal,
  onOpenAssistant,
}) => {
  const [isSmartMenuOpen, setIsSmartMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, action: () => onNavigate('home') },
    { id: 'courses', label: 'Courses', icon: BookOpen, action: () => onNavigate('courses') },
    { id: 'admissions', label: 'Enroll Now', icon: GraduationCap, action: () => onNavigate('admissions') },
    { id: 'profile', label: 'Profile', icon: User, action: onOpenPortal },
  ];

  return (
    <>
      {/* 1. Smart Modal Menu Interface Overlay */}
      {isSmartMenuOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setIsSmartMenuOpen(false)}
        >
          <div 
            className="w-full max-w-xl rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-[#081229]/95 via-[#050A18]/95 to-[#02050E]/95 p-6 shadow-[0_20px_60px_-10px_rgba(6,182,212,0.3),0_0_35px_rgba(245,158,11,0.2)] backdrop-blur-2xl transition-all duration-300 transform scale-100 mb-16 sm:mb-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-amber-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                  <Sparkles className="h-5 w-5 fill-slate-950" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-white tracking-wide">
                    UDL Smart Hub & Command Menu
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Instant access to live AI classrooms, exam center, registrar admin, and tutors
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSmartMenuOpen(false)}
                className="rounded-xl border border-slate-700 bg-[#0A132C] p-2 text-slate-400 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Smart Grid Actions */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              
              {/* Classroom */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenClassroom('lesson-ur-1-1');
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-[#071128] hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 group-hover:scale-110 transition">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-white group-hover:text-amber-300 transition">
                  AI Classroom
                </span>
                <span className="text-[10px] text-slate-400">
                  Live dialogues & grammar
                </span>
              </button>

              {/* Roleplay Arena */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenRoleplay();
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-[#071128] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-white group-hover:text-cyan-300 transition">
                  Roleplay Arena
                </span>
                <span className="text-[10px] text-slate-400">
                  Voice fluency & viva
                </span>
              </button>

              {/* Vocab SRS */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenVocab();
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-[#071128] hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 group-hover:scale-110 transition">
                  <Brain className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-white group-hover:text-purple-300 transition">
                  SRS Vocab Bank
                </span>
                <span className="text-[10px] text-slate-400">
                  5-Box Leitner spaced rep
                </span>
              </button>

              {/* CEFR Exams */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenExam();
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#071128] hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition">
                  <Award className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-white group-hover:text-emerald-300 transition">
                  CEFR Exam Center
                </span>
                <span className="text-[10px] text-slate-400">
                  Accredited diploma test
                </span>
              </button>

              {/* School Admin Panel (Envato Theme) */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenAdmin();
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-500/15 via-[#0A1638] to-[#040816] hover:border-amber-300 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 group-hover:scale-110 transition shadow">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-amber-300 group-hover:text-amber-200 transition">
                  Admin Console
                </span>
                <span className="text-[10px] text-slate-400">
                  Registrar & school hub
                </span>
              </button>

              {/* Athena AI Tutor */}
              <button
                onClick={() => {
                  setIsSmartMenuOpen(false);
                  onOpenAssistant();
                }}
                className="group flex flex-col items-start p-3.5 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-[#071128] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition text-left"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition">
                  <Headphones className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs font-bold text-white group-hover:text-cyan-300 transition">
                  Athena AI Assistant
                </span>
                <span className="text-[10px] text-slate-400">
                  Real-time voice tutor
                </span>
              </button>

            </div>

            {/* Quick Institutional Footer inside Modal */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center space-x-2">
                <Globe2 className="h-3.5 w-3.5 text-amber-400" />
                <span>Global HQ: NYC, LA. ZIP 00010 · Islamabad Regional Desk</span>
              </div>
              <span className="mt-2 sm:mt-0 text-slate-500 font-mono">support@udl.edu</span>
            </div>

          </div>
        </div>
      )}

      {/* 2. Floating Frosted Glow Bottom Navigation Bar */}
      <nav 
        className="fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg select-none transition-all duration-300"
        aria-label="Bottom Navigation"
      >
        <div className="relative flex items-center justify-between rounded-full border border-cyan-500/30 bg-[#050D24]/85 px-3 py-2 shadow-[0_10px_35px_-5px_rgba(6,182,212,0.35),0_0_25px_rgba(245,158,11,0.18)] backdrop-blur-2xl ring-1 ring-white/10">
          
          {/* Subtle Ambient Light Gradient Inside */}
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500/10 via-transparent to-amber-500/10 opacity-70 pointer-events-none"></div>

          {/* First 2 items: Home, Courses */}
          {navItems.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className={`group flex flex-1 flex-col items-center justify-center py-1 transition-all duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'text-slate-400'
                  }`} />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-amber-400"></span>
                  )}
                </div>
                <span className={`mt-1 text-[10px] font-bold tracking-tight ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Center: Smart Model Menu Launcher Button */}
          <div className="flex items-center justify-center px-1">
            <button
              onClick={() => setIsSmartMenuOpen(true)}
              className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 via-amber-400 to-amber-300 p-0.5 shadow-[0_0_20px_rgba(6,182,212,0.6),0_0_10px_rgba(245,158,11,0.5)] transition-transform duration-200 hover:scale-105 active:scale-95"
              title="Open Smart Menu Interface"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#050C22] transition group-hover:bg-[#071230]">
                <Sparkles className="h-5 w-5 text-amber-300 transition-transform group-hover:rotate-12" />
              </div>
              {/* Outer Pulse Ring */}
              <span className="absolute -inset-0.5 rounded-full bg-cyan-400/30 animate-ping pointer-events-none opacity-40"></span>
            </button>
          </div>

          {/* Last 2 items: Enroll Now, Profile */}
          {navItems.slice(2).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className={`group flex flex-1 flex-col items-center justify-center py-1 transition-all duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'text-slate-400'
                  }`} />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-amber-400"></span>
                  )}
                </div>
                <span className={`mt-1 text-[10px] font-bold tracking-tight ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}

        </div>
      </nav>
    </>
  );
};
