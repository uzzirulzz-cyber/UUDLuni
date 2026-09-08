import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare, Globe2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/universityData';

export const StudentCommunity: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="community" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              GLOBAL ALUMNI & VOICES
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              What Our Students Say
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Real stories. Real progress. From beginner learners to international diplomats.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <button
              onClick={prevTestimonial}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-amber-500 hover:text-amber-400 transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextTestimonial}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-amber-500 hover:text-amber-400 transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#070F22]/90 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_10px_25px_-5px_rgba(245,158,11,0.2)]"
            >
              <Quote className="h-6 w-6 text-amber-500/40 mb-3" />

              <p className="text-xs text-slate-300 italic leading-relaxed">
                "{t.quote}"
              </p>

              <div className="mt-6 flex items-center space-x-3 border-t border-slate-800/80 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-amber-500/40"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-1.5">
                    <h4 className="text-xs font-bold text-white">{t.name}</h4>
                    <span className="text-sm">{t.flag}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{t.country}</p>
                  
                  {/* Star Rating */}
                  <div className="mt-1 flex items-center space-x-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Language Exchange Partner Community Banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-[#071228] to-amber-950/20 p-5 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Globe2 className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Join the UDL Global Language Exchange</h4>
              <p className="text-xs text-slate-300">Practice with native speakers in Pakistan, UK, China, France, Spain, Germany, and Arab regions.</p>
            </div>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-semibold text-emerald-300">1,480+ Students Live in Chat</span>
          </div>
        </div>

      </div>
    </section>
  );
};
