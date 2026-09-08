import React, { useState } from 'react';
import { 
  Globe, 
  BookOpen, 
  Search, 
  User, 
  Sparkles, 
  Menu, 
  X, 
  ChevronDown, 
  LogOut, 
  GraduationCap, 
  LayoutDashboard,
  Bell,
  Shield
} from 'lucide-react';
import { LANGUAGES } from '../data/universityData';
import { Language, StudentProfile } from '../types';

interface HeaderProps {
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  currentUser: StudentProfile | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
  onOpenDashboard: () => void;
  onOpenAITutor: () => void;
  onOpenClassroom?: (lessonId?: string) => void;
  onOpenRoleplay?: () => void;
  onOpenVocab?: () => void;
  onOpenExam?: () => void;
  onOpenAdmin?: () => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onSearch: (term: string) => void;
  searchQuery: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onSelectLanguage,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenDashboard,
  onOpenAITutor,
  onOpenClassroom,
  onOpenRoleplay,
  onOpenVocab,
  onOpenExam,
  onOpenAdmin,
  activeSection,
  onNavigateSection,
  onSearch,
  searchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'about', label: 'About' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'pricing', label: 'Plans' },
    { id: 'community', label: 'Community' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-[#040814]/90 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* University Crest & Brand */}
        <div 
          onClick={() => onNavigateSection('home')}
          className="group flex cursor-pointer items-center space-x-3.5 transition-transform hover:scale-[1.01]"
        >
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
            <img 
              src="/logo.png" 
              alt="University of Diverse Languages Official Logo" 
              referrerPolicy="no-referrer"
              className="h-14 w-14 object-contain filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-bold tracking-wider text-white sm:text-base">
              UNIVERSITY
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-amber-300 uppercase">
              OF DIVERSE LANGUAGES
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center space-x-1 lg:flex xl:space-x-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigateSection(link.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors sm:text-sm ${
                activeSection === link.id
                  ? 'bg-amber-500/15 text-amber-300 shadow-[inset_0_0_10px_rgba(245,158,11,0.1)] border border-amber-500/30'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Global Search Bar */}
        <div className="relative hidden w-48 sm:block md:w-56 lg:w-60">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search languages, courses..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full rounded-full border border-slate-700/80 bg-[#0A1226]/80 py-1.5 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-400 backdrop-blur transition-all focus:border-amber-500 focus:bg-[#0E1B38] focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
          {searchQuery && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Classroom Direct Button */}
          {onOpenClassroom && (
            <button
              onClick={() => onOpenClassroom('lesson-ur-1-1')}
              className="hidden lg:flex items-center space-x-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 hover:border-amber-400 transition"
              title="Launch Interactive Lesson Classroom"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>Classroom</span>
            </button>
          )}

          {/* AI Roleplay Direct Button */}
          {onOpenRoleplay && (
            <button
              onClick={onOpenRoleplay}
              className="hidden xl:flex items-center space-x-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1.5 text-xs font-semibold text-purple-300 hover:bg-purple-900/60 transition"
              title="Interactive AI Teacher Roleplay"
            >
              <span>🎙️ Roleplay</span>
            </button>
          )}

          {/* Vocab SRS Button */}
          {onOpenVocab && (
            <button
              onClick={onOpenVocab}
              className="hidden xl:flex items-center space-x-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/60 transition"
              title="Spaced Repetition Vocabulary Bank"
            >
              <span>🧠 Vocab</span>
            </button>
          )}

          {/* Exam Center Button */}
          {onOpenExam && (
            <button
              onClick={onOpenExam}
              className="hidden md:flex items-center space-x-1.5 rounded-full border border-amber-500/40 bg-gradient-to-r from-amber-500/20 to-amber-600/20 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:border-amber-400 transition"
              title="Official Accredited CEFR Examination"
            >
              <GraduationCap className="h-3.5 w-3.5 text-amber-400" />
              <span>Exam</span>
            </button>
          )}

          {/* Admin School Management Console Button */}
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="hidden lg:flex items-center space-x-1.5 rounded-full border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-[#0A1638] to-[#040816] px-3 py-1.5 text-xs font-semibold text-amber-300 hover:border-amber-300 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition"
              title="School Management Admin Console"
            >
              <Shield className="h-3.5 w-3.5 text-amber-400" />
              <span>Admin Hub</span>
            </button>
          )}

          {/* AI Language Assistant Quick Launch */}
          <button
            onClick={onOpenAITutor}
            className="group relative flex items-center space-x-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-900/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.35)]"
            title="Launch Athena AI Language Assistant"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="hidden md:inline">AI Tutor</span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
          </button>

          {/* Multilingual Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700/80 bg-[#0A1226] px-2.5 py-1.5 text-xs text-slate-200 transition-all hover:border-amber-500/50 hover:bg-slate-800"
            >
              <span className="text-sm">{currentLanguage.flag}</span>
              <span className="hidden font-medium sm:inline">{currentLanguage.name}</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-amber-500/30 bg-[#081024] p-1.5 shadow-2xl backdrop-blur-xl z-50">
                <div className="px-2 py-1 text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                  Select Language / زبان منتخب کریں
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onSelectLanguage(lang);
                        setLangDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                        currentLanguage.code === lang.code
                          ? 'bg-amber-500/20 text-amber-300 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-base">{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-serif">{lang.nativeName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Auth or Student Portal State */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 rounded-full border border-amber-500/40 bg-[#0A1226] p-1 pr-3 text-xs text-slate-200 hover:border-amber-400 hover:bg-slate-800 transition"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="h-7 w-7 rounded-full object-cover ring-1 ring-amber-400/50"
                />
                <span className="hidden font-medium sm:inline">{currentUser.name.split(' ')[0]}</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-amber-500/30 bg-[#081024] p-2 shadow-2xl backdrop-blur-xl z-50">
                  <div className="border-b border-slate-800 px-3 py-2">
                    <p className="text-xs font-bold text-white">{currentUser.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                    <div className="mt-1 inline-flex items-center rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-300">
                      Streak: {currentUser.studyStreakDays} Days 🔥
                    </div>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        onOpenDashboard();
                        setUserDropdownOpen(false);
                      }}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-xs text-slate-200 hover:bg-amber-500/20 hover:text-amber-300"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Student Learning Dashboard</span>
                    </button>
                    {onOpenAdmin && (
                      <button
                        onClick={() => {
                          onOpenAdmin();
                          setUserDropdownOpen(false);
                        }}
                        className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-xs text-amber-300 hover:bg-amber-500/20"
                      >
                        <Shield className="h-4 w-4" />
                        <span>School Admin Console</span>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onLogout();
                        setUserDropdownOpen(false);
                      }}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/20"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
              >
                Login
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="relative overflow-hidden rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-4 py-1.5 text-xs font-bold text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(245,158,11,0.6)]"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Student Dashboard Direct Button */}
          <button
            onClick={onOpenDashboard}
            className="hidden sm:flex items-center space-x-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition"
          >
            <GraduationCap className="h-4 w-4 text-amber-400" />
            <span>Portal</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-amber-500/20 bg-[#040814]/95 px-4 py-4 backdrop-blur-2xl lg:hidden">
          <div className="mb-3">
            <input
              type="text"
              placeholder="Search languages, courses..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#0A1226] py-2 pl-3 pr-3 text-xs text-slate-200 placeholder-slate-400"
            />
          </div>
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigateSection(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-amber-500/20 text-amber-300 font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-col space-y-2 border-t border-slate-800 pt-4">
            <button
              onClick={() => {
                onOpenDashboard();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center space-x-2 rounded-lg bg-amber-500/20 py-2 text-xs font-semibold text-amber-300"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Open Student Portal</span>
            </button>
            {onOpenAdmin && (
              <button
                onClick={() => {
                  onOpenAdmin();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 rounded-lg bg-[#0E1B38] border border-amber-500/30 py-2 text-xs font-semibold text-amber-300"
              >
                <Shield className="h-4 w-4 text-amber-400" />
                <span>School Management Admin</span>
              </button>
            )}
            <button
              onClick={() => {
                onOpenAITutor();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center space-x-2 rounded-lg bg-cyan-950/60 border border-cyan-500/40 py-2 text-xs font-semibold text-cyan-300"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span>Launch Athena AI Language Assistant</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
