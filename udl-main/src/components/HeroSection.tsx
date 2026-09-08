import React from 'react';
import { 
  ArrowRight, 
  Compass, 
  Award, 
  Users, 
  BookOpen, 
  Clock, 
  Languages, 
  GraduationCap, 
  Sparkles 
} from 'lucide-react';
import { HeroGlobe } from './HeroGlobe';
import { LANGUAGES } from '../data/universityData';
import { Language } from '../types';

interface HeroSectionProps {
  onSelectLanguage: (lang: Language) => void;
  selectedLanguage: Language;
  onExploreCourses: () => void;
  onStartLearning: () => void;
  onOpenAITutor: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectLanguage,
  selectedLanguage,
  onExploreCourses,
  onStartLearning,
  onOpenAITutor,
}) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-24">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"></div>
      <div className="pointer-events-none absolute top-1/4 -left-20 h-80 w-80 rounded-full bg-cyan-600/10 blur-[100px]"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Hero Narrative Column */}
          <div className="flex flex-col items-start lg:col-span-6">
            
            {/* Academic Eyebrow / Tagline */}
            <div className="inline-flex items-center space-x-2.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-amber-300 uppercase shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              <img 
                src="/logo.png" 
                alt="University of Diverse Languages Logo" 
                referrerPolicy="no-referrer" 
                className="h-5 w-5 object-contain"
              />
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>LEARN · CONNECT · GROW</span>
            </div>

            {/* University Headline */}
            <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-6xl leading-[1.15]">
              University of{' '}
              <span className="gold-gradient-text block">Diverse Languages</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-base font-normal text-slate-300 sm:text-lg lg:text-xl max-w-xl leading-relaxed">
              Learn global languages. Build your future. Connect with the world through world-class faculty, accredited credentials, and AI-accelerated immersion.
            </p>

            {/* Multilingual Flag Quick Selector Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-[#081126]/80 p-2 backdrop-blur-md">
              <span className="text-xs font-medium text-slate-400 pl-2">Major Tracks:</span>
              {LANGUAGES.slice(0, 5).map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onSelectLanguage(lang)}
                  className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1 text-xs transition-all ${
                    selectedLanguage.code === lang.code
                      ? 'bg-amber-500/30 border border-amber-400 text-amber-200 shadow-md font-bold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
              <button
                onClick={onExploreCourses}
                className="rounded-lg px-2 py-1 text-xs text-amber-400 hover:text-amber-300 font-semibold"
              >
                + More
              </button>
            </div>

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onStartLearning}
                className="group relative flex items-center space-x-2.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.45)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(245,158,11,0.65)] active:scale-95"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onExploreCourses}
                className="flex items-center space-x-2 rounded-full border border-slate-700 bg-[#0A142D]/80 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition-all hover:border-amber-500/60 hover:bg-[#0F1E40] hover:text-white active:scale-95"
              >
                <Compass className="h-4 w-4 text-amber-400" />
                <span>Explore Courses</span>
              </button>

              <button
                onClick={onOpenAITutor}
                className="flex items-center space-x-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-900/40 transition"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Meet Athena AI</span>
              </button>
            </div>

            {/* Accredited University Trust Note */}
            <div className="mt-6 flex items-center space-x-3 text-xs text-slate-400">
              <Award className="h-4 w-4 text-amber-400" />
              <span>International CEFR & UNESCO Accredited Curriculum</span>
            </div>
          </div>

          {/* Right Center Globe Visual Column */}
          <div className="lg:col-span-6 flex justify-center">
            <HeroGlobe
              onSelectLanguage={onSelectLanguage}
              selectedLanguage={selectedLanguage}
            />
          </div>
        </div>

        {/* Horizontal Statistics & University Benefits Bar */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          
          <div className="flex items-center space-x-3 rounded-2xl border border-amber-500/20 bg-[#081126]/70 p-4 backdrop-blur-md transition-transform hover:-translate-y-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">40+ Languages</p>
              <p className="text-[11px] text-slate-400 leading-tight">Urdu, English, Chinese, French and more...</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 rounded-2xl border border-amber-500/20 bg-[#081126]/70 p-4 backdrop-blur-md transition-transform hover:-translate-y-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Expert Instructors</p>
              <p className="text-[11px] text-slate-400 leading-tight">Learn from certified language professionals</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 rounded-2xl border border-amber-500/20 bg-[#081126]/70 p-4 backdrop-blur-md transition-transform hover:-translate-y-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Flexible Learning</p>
              <p className="text-[11px] text-slate-400 leading-tight">Study anytime, anywhere on any device</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 rounded-2xl border border-amber-500/20 bg-[#081126]/70 p-4 backdrop-blur-md transition-transform hover:-translate-y-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Global Community</p>
              <p className="text-[11px] text-slate-400 leading-tight">Connect with 50,000+ learners worldwide</p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center space-x-3 rounded-2xl border border-amber-500/20 bg-[#081126]/70 p-4 backdrop-blur-md transition-transform hover:-translate-y-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Get Certified</p>
              <p className="text-[11px] text-slate-400 leading-tight">Boost career with recognized diplomas</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
