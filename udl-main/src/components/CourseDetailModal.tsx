import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Clock, 
  Users, 
  CheckCircle2, 
  BookOpen, 
  Video, 
  FileText, 
  Award, 
  Heart, 
  Sparkles,
  ChevronRight,
  Shield
} from 'lucide-react';
import { Course } from '../types';

interface CourseDetailModalProps {
  course: Course;
  onClose: () => void;
  onEnroll: (course: Course) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onEnroll,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructors' | 'reviews'>('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md overflow-y-auto">
      <div className="relative my-8 w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-500/40 bg-[#070F22] shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-slate-700 backdrop-blur"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Hero Banner with Landmark */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
          <img
            src={course.landmark}
            alt={course.landmarkName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070F22] via-[#070F22]/60 to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-amber-500/20 border border-amber-500/50 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                {course.flag} {course.language}
              </span>
              <span className="text-xs text-slate-300 font-medium">
                {course.levelRange}
              </span>
              <span className="flex items-center text-xs text-amber-400 font-bold">
                <Star className="h-3.5 w-3.5 fill-amber-400 mr-1" />
                {course.rating} ({course.reviewsCount} reviews)
              </span>
            </div>

            <h2 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-white">
              {course.title}
            </h2>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-[#060C1B] px-6">
          {(['overview', 'curriculum', 'instructors', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-4 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === tab
                  ? 'border-b-2 border-amber-400 text-amber-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* Left Content Area (7 Cols) */}
            <div className="lg:col-span-7">
              {activeTab === 'overview' && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Course Description
                    </h4>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      What You Will Master
                    </h4>
                    <div className="mt-3 space-y-2">
                      {course.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Instructor Preview */}
                  <div className="rounded-2xl border border-slate-800 bg-[#0A132C] p-4 flex items-center space-x-4">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-amber-500/40"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-white">{course.instructor.name}</h5>
                      <p className="text-[11px] text-amber-300">{course.instructor.title}</p>
                      <p className="text-[10px] text-slate-400">{course.instructor.institution}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'curriculum' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Syllabus & Module Breakdown
                  </h4>
                  {course.curriculum.map((mod, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-800 bg-[#0A132C] p-4">
                      <h5 className="text-xs font-bold text-amber-300 flex items-center space-x-2">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{mod.module}</span>
                      </h5>
                      <ul className="mt-2.5 space-y-1.5 pl-6 list-disc text-xs text-slate-300">
                        {mod.lessons.map((lesson, lIdx) => (
                          <li key={lIdx}>{lesson}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'instructors' && (
                <div className="rounded-2xl border border-slate-800 bg-[#0A132C] p-6 text-left">
                  <div className="flex items-center space-x-4">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-amber-400"
                    />
                    <div>
                      <h4 className="text-base font-bold text-white">{course.instructor.name}</h4>
                      <p className="text-xs text-amber-300">{course.instructor.title}</p>
                      <p className="text-xs text-slate-400 mt-1">{course.instructor.institution}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                    Distinguished scholar dedicated to conversational fluency, morphological nuance, and cultural immersion. Author of three linguistic monographs and coordinator of UDL's multilingual dialect research symposium.
                  </p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-2xl font-bold text-white">{course.rating}</span>
                      <span className="text-xs text-slate-400 ml-1">/ 5.0 rating</span>
                    </div>
                    <span className="text-xs text-amber-400 font-semibold">{course.reviewsCount} Verified Student Reviews</span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#0A132C] p-3 text-xs text-slate-300">
                    <p className="font-bold text-white">"Exceeded all expectations"</p>
                    <p className="mt-1 text-slate-400">"The audio analysis and native professor feedback helped me pass my CEFR exam on the first attempt."</p>
                    <span className="mt-2 block text-[10px] text-amber-400">— Verified Student, Batch of 2026</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Card: Course Includes & Action (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-amber-500/30 bg-[#081229] p-5 shadow-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Course Includes
                </h4>

                <ul className="mt-4 space-y-2.5 text-xs text-slate-300 border-b border-slate-800 pb-4">
                  <li className="flex items-center space-x-2">
                    <Video className="h-4 w-4 text-amber-400" />
                    <span>50+ HD Video Lessons</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-amber-400" />
                    <span>Interactive Practice Exercises & PDFs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-amber-400" />
                    <span>Live Weekly Cohort Seminars</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    <span>Athena AI Speech Practice Tutor</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span>Official Verified Diploma upon Graduation</span>
                  </li>
                </ul>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Duration:</span>
                  <span className="font-medium text-white">{course.duration}</span>
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>Tuition:</span>
                  <span className="font-heading text-xl font-bold text-amber-300">${course.price}</span>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex flex-col space-y-2">
                  <button
                    onClick={() => {
                      onClose();
                      onEnroll(course);
                    }}
                    className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3 text-xs font-bold text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:brightness-110 active:scale-95 transition"
                  >
                    Enroll Now ➔
                  </button>

                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`flex items-center justify-center space-x-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                      isWishlisted
                        ? 'border-rose-500/50 bg-rose-500/10 text-rose-400'
                        : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                  </button>
                </div>

                <p className="mt-3 text-center text-[10px] text-slate-500 flex items-center justify-center space-x-1">
                  <Shield className="h-3 w-3" />
                  <span>14-day 100% money back guarantee</span>
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
