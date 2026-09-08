import React, { useState } from 'react';
import { 
  Star, 
  Users, 
  ArrowRight, 
  Search, 
  Filter, 
  Clock, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  ChevronRight,
  Headphones,
  LifeBuoy
} from 'lucide-react';
import { Course, Language } from '../types';

interface CourseCatalogProps {
  courses: Course[];
  languages: Language[];
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (course: Course) => void;
  onOpenDashboard: () => void;
  onOpenApplyModal: () => void;
  selectedLanguage: Language | null;
  onFilterByLanguage: (lang: Language | null) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  courses,
  languages,
  onSelectCourse,
  onEnrollCourse,
  onOpenDashboard,
  onOpenApplyModal,
  selectedLanguage,
  onFilterByLanguage,
}) => {
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCourses = courses.filter((c) => {
    const matchesLanguage = selectedLanguage ? c.languageCode === selectedLanguage.code : true;
    const matchesLevel = levelFilter === 'All' ? true : c.level === levelFilter || c.level === 'All Levels';
    const matchesSearch = searchQuery
      ? c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.nativeTitle.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesLanguage && matchesLevel && matchesSearch;
  });

  return (
    <section id="courses" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              FEATURED COURSES
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Popular Language Courses
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Explore our most in-demand language programs and start your global journey today.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-3">
            {selectedLanguage && (
              <button
                onClick={() => onFilterByLanguage(null)}
                className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/25 transition"
              >
                Clear Filter ({selectedLanguage.name}) ✕
              </button>
            )}
            <button
              onClick={() => onFilterByLanguage(null)}
              className="group flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
            >
              <span>View All Courses</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#070F22]/80 p-3 backdrop-blur-md">
          {/* Language Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => onFilterByLanguage(null)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                !selectedLanguage
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              All Languages
            </button>
            {languages.slice(0, 6).map((lang) => (
              <button
                key={lang.code}
                onClick={() => onFilterByLanguage(lang)}
                className={`flex items-center space-x-1 rounded-lg px-2.5 py-1.5 text-xs transition ${
                  selectedLanguage?.code === lang.code
                    ? 'bg-amber-500/30 text-amber-300 border border-amber-500/50 font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>

          {/* Search and Level Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Filter courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 sm:w-44 rounded-lg border border-slate-700 bg-[#0A1226] py-1 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#0A1226] px-2 py-1 text-xs text-slate-300 focus:border-amber-500 focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Main Content Grid: Courses on the left, Side Widgets on the right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Course Cards Grid (9 Cols on Desktop) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-amber-500/20 bg-[#070F22]/90 backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-[0_15px_30px_-10px_rgba(245,158,11,0.25)]"
                >
                  {/* Top Landmark Visual Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                    <img
                      src={course.landmark}
                      alt={course.landmarkName}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070F22] via-[#070F22]/40 to-transparent"></div>
                    
                    {/* Language Flag Badge */}
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur border border-slate-700/60">
                      <span className="text-sm">{course.flag}</span>
                      <span>{course.language}</span>
                    </div>

                    {/* Landmark Name Indicator */}
                    <div className="absolute bottom-2 left-3 right-3 text-[11px] font-medium text-amber-200/90 truncate drop-shadow-md">
                      📍 {course.landmarkName.split('(')[0]}
                    </div>
                  </div>

                  {/* Course Details Content */}
                  <div className="flex flex-1 flex-col p-4">
                    {/* Level Range */}
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-medium text-amber-400/90">{course.levelRange}</span>
                      <span className="flex items-center space-x-1 text-[11px]">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span>{course.duration.split(' ')[0]} {course.duration.split(' ')[1]}</span>
                      </span>
                    </div>

                    {/* Course Title */}
                    <h3 
                      onClick={() => onSelectCourse(course)}
                      className="mt-2 font-heading text-base font-bold text-white group-hover:text-amber-300 transition-colors cursor-pointer line-clamp-2"
                    >
                      {course.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                      {course.description}
                    </p>

                    {/* Metric Stars & Student Count */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-300">
                      <div className="flex items-center space-x-1 text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold">{course.rating}</span>
                        <span className="text-[10px] text-slate-400">({course.reviewsCount.toLocaleString()})</span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-400">
                        <Users className="h-3.5 w-3.5" />
                        <span>{course.studentsCount.toLocaleString()}+ Students</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        onClick={() => onEnrollCourse(course)}
                        className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2 px-3 text-xs font-bold text-slate-950 shadow-md transition-all hover:brightness-110 hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      >
                        Enroll Now ➔
                      </button>
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-amber-500/50 hover:text-white transition"
                      >
                        Overview
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 p-12 text-center">
                <BookOpen className="h-10 w-10 text-slate-500" />
                <p className="mt-3 text-sm font-semibold text-slate-300">No courses match your filter criteria.</p>
                <button
                  onClick={() => {
                    onFilterByLanguage(null);
                    setLevelFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 text-xs font-bold text-amber-400 hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Side Promotional Widget & Quick Links (3 Cols on Desktop) */}
          <div className="flex flex-col space-y-6 lg:col-span-4">
            
            {/* "Your Global Language Journey Starts Here" Card with Student photo */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0D1B3E] via-[#081229] to-[#040817] p-5 shadow-2xl">
              <div className="relative z-10 flex flex-col items-start">
                <span className="rounded-full bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                  ADMISSIONS 2026
                </span>
                
                <h3 className="mt-3 font-heading text-xl font-bold text-white leading-snug">
                  Your Global Language Journey Starts Here
                </h3>
                
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Gain new skills. Expand your opportunities. Be global with international language certifications recognized worldwide.
                </p>

                <button
                  onClick={onOpenApplyModal}
                  className="mt-4 flex items-center space-x-1.5 rounded-full bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)] transition hover:scale-105 hover:bg-amber-300"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Student Visual with globe badge */}
              <div className="mt-4 relative h-40 w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
                  alt="Student Community at UDL"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081229] via-transparent to-transparent"></div>
                
                <div className="absolute bottom-2 right-2 flex items-center space-x-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] text-amber-300 border border-amber-400/40 backdrop-blur">
                  <Sparkles className="h-3 w-3 text-amber-400" />
                  <span>50k+ Alumni Active</span>
                </div>
              </div>
            </div>

            {/* Quick Links Menu Card */}
            <div className="rounded-2xl border border-slate-800 bg-[#070F22]/90 p-5 backdrop-blur-md shadow-xl">
              <h4 className="font-heading text-sm font-bold text-white tracking-wide uppercase flex items-center space-x-2">
                <GraduationCap className="h-4 w-4 text-amber-400" />
                <span>Quick Links</span>
              </h4>

              <div className="mt-4 flex flex-col space-y-2">
                <button
                  onClick={onOpenDashboard}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-[#0E1B3E] hover:text-amber-300"
                >
                  <div className="flex items-center space-x-2.5">
                    <GraduationCap className="h-4 w-4 text-amber-400" />
                    <span>Student Portal</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => onEnrollCourse(courses[0])}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-[#0E1B3E] hover:text-amber-300"
                >
                  <div className="flex items-center space-x-2.5">
                    <BookOpen className="h-4 w-4 text-amber-400" />
                    <span>Course Registration</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </button>

                <button
                  onClick={onOpenDashboard}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-[#0E1B3E] hover:text-amber-300"
                >
                  <div className="flex items-center space-x-2.5">
                    <Headphones className="h-4 w-4 text-amber-400" />
                    <span>Live Classes</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('faq');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-[#0E1B3E] hover:text-amber-300"
                >
                  <div className="flex items-center space-x-2.5">
                    <LifeBuoy className="h-4 w-4 text-amber-400" />
                    <span>Support Center</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
