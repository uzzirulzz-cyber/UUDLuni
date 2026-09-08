import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Sparkles, Compass } from 'lucide-react';
import { LANGUAGES } from '../data/universityData';
import { Language } from '../types';

interface HeroGlobeProps {
  onSelectLanguage: (lang: Language) => void;
  selectedLanguage: Language;
}

export const HeroGlobe: React.FC<HeroGlobeProps> = ({
  onSelectLanguage,
  selectedLanguage,
}) => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isRotating, setIsRotating] = useState(true);
  const [activeAudioMessage, setActiveAudioMessage] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background starfield & golden particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth || 600);
    let height = (canvas.height = canvas.offsetHeight || 600);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      opacity: number;
      gold: boolean;
    }> = [];

    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.6,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.7 + 0.2,
        gold: Math.random() > 0.4,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(245, 158, 11, ${p.opacity})`
          : `rgba(186, 230, 253, ${p.opacity * 0.8})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Continuous subtle rotation for the globe orbit
  useEffect(() => {
    if (!isRotating) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.4) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [isRotating]);

  // Audio pronunciation helper
  const handlePlayLanguageAudio = (lang: Language) => {
    onSelectLanguage(lang);
    setActiveAudioMessage(`"${lang.audioSamplePhrase}" — ${lang.audioSampleTranslation}`);

    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(lang.audioSamplePhrase);
        // Match speech synthesis language code
        const langMap: Record<string, string> = {
          en: 'en-US',
          ur: 'ur-PK',
          zh: 'zh-CN',
          fr: 'fr-FR',
          es: 'es-ES',
          de: 'de-DE',
          ar: 'ar-SA',
          ja: 'ja-JP',
        };
        utterance.lang = langMap[lang.code] || 'en-US';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // Speech synthesis gracefully unhandled
    }

    setTimeout(() => {
      setActiveAudioMessage(null);
    }, 6000);
  };

  // Fixed orbital positioning around the central globe
  const orbitNodes = [
    { langCode: 'en', angle: 30, radius: 190, side: 'top-right' },
    { langCode: 'zh', angle: 75, radius: 215, side: 'right' },
    { langCode: 'es', angle: 125, radius: 205, side: 'bottom-right' },
    { langCode: 'de', angle: 160, radius: 210, side: 'bottom-right-low' },
    { langCode: 'fr', angle: 220, radius: 210, side: 'bottom-left' },
    { langCode: 'ur', angle: 280, radius: 215, side: 'left' },
    { langCode: 'ar', angle: 335, radius: 190, side: 'top-left' },
  ];

  return (
    <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center py-6 select-none">
      {/* Background Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      />

      {/* Decorative Golden Calligraphy Banner */}
      <div className="absolute -top-4 right-2 sm:right-10 z-20 hidden md:block">
        <div className="flex flex-col items-end">
          <span className="font-serif italic text-2xl font-bold tracking-wide text-amber-300 drop-shadow-[0_2px_10px_rgba(245,158,11,0.5)]">
            Different Languages
          </span>
          <span className="font-serif italic text-xl font-medium text-amber-100/90 -mt-1 tracking-wider drop-shadow-[0_2px_8px_rgba(245,158,11,0.3)]">
            One World
          </span>
          <div className="mt-1 h-[2px] w-24 bg-gradient-to-l from-amber-400 to-transparent"></div>
        </div>
      </div>

      {/* Central Visual Stage */}
      <div 
        className="relative flex h-[360px] w-[360px] sm:h-[430px] sm:w-[430px] items-center justify-center"
        onMouseEnter={() => setIsRotating(false)}
        onMouseLeave={() => setIsRotating(true)}
      >
        {/* Deep Aura Glow Behind Globe */}
        <div className="absolute h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"></div>
        <div className="absolute h-48 w-48 rounded-full bg-amber-500/20 blur-2xl"></div>

        {/* Orbit Rings (Golden & Cyan) */}
        <div 
          className="absolute h-[340px] w-[340px] sm:h-[390px] sm:w-[390px] rounded-full border border-amber-500/25 transition-transform duration-1000 ease-linear"
          style={{ transform: `rotate(${rotationAngle * 0.5}deg)` }}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]"></span>
          <span className="absolute -bottom-1 left-1/4 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06B6D4]"></span>
        </div>

        <div 
          className="absolute h-[290px] w-[290px] sm:h-[330px] sm:w-[330px] rounded-full border border-cyan-400/20 border-dashed transition-transform duration-1000 ease-linear"
          style={{ transform: `rotate(${-rotationAngle * 0.3}deg)` }}
        ></div>

        {/* Glowing Multilingual Globe Core */}
        <div className="relative z-10 flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-b from-[#0e214d] via-[#091533] to-[#040817] shadow-[0_0_45px_rgba(14,165,233,0.35),inset_0_0_35px_rgba(245,158,11,0.25)]">
          {/* Globe Grid Lines SVG */}
          <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 100 100">
            {/* Latitude Ellipses */}
            <ellipse cx="50" cy="50" rx="46" ry="14" fill="none" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="2,2" />
            <ellipse cx="50" cy="50" rx="46" ry="28" fill="none" stroke="#38BDF8" strokeWidth="0.8" />
            <ellipse cx="50" cy="50" rx="46" ry="42" fill="none" stroke="#F59E0B" strokeWidth="0.6" strokeDasharray="3,2" />
            {/* Longitude Lines */}
            <ellipse cx="50" cy="50" rx="14" ry="46" fill="none" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="2,2" />
            <ellipse cx="50" cy="50" rx="28" ry="46" fill="none" stroke="#F59E0B" strokeWidth="0.8" />
            {/* Equator & Meridian */}
            <line x1="4" y1="50" x2="96" y2="50" stroke="#FBBF24" strokeWidth="1.2" />
            <line x1="50" y1="4" x2="50" y2="96" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,1" />
          </svg>

          {/* Continents glow simulation */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <Compass className="h-8 w-8 text-amber-400/90 animate-pulse" />
            <span className="font-heading text-xs font-bold tracking-widest text-amber-200">
              UDL GLOBE
            </span>
            <span className="text-[10px] text-cyan-300 tracking-wider font-mono">
              40+ ACCREDITED
            </span>
          </div>

          {/* High-tech scanline sweep effect */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-pulse"></div>
        </div>

        {/* The Open Golden Education Book (Directly below globe) */}
        <div className="absolute -bottom-6 sm:-bottom-8 z-20 flex flex-col items-center">
          {/* Radiating Light Beams from the book */}
          <div className="h-10 w-44 bg-gradient-to-t from-amber-400/30 via-yellow-200/10 to-transparent blur-md"></div>
          
          {/* Open Book SVG Illustration */}
          <svg className="h-16 w-52 sm:h-20 sm:w-64 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]" viewBox="0 0 200 60">
            <defs>
              <linearGradient id="bookPageLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="50%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="bookPageRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="50%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="bookCover" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
            </defs>

            {/* Book Spine Center */}
            <path d="M 100 8 L 100 52" stroke="#F59E0B" strokeWidth="2.5" />

            {/* Left Page Layers */}
            <path d="M 100 12 C 70 8 30 14 10 18 L 14 50 C 35 46 70 42 100 48 Z" fill="url(#bookPageLeft)" opacity="0.95" />
            <path d="M 100 15 C 72 12 35 18 18 22 L 22 52 C 38 48 72 44 100 50 Z" fill="#FEF3C7" opacity="0.7" />

            {/* Right Page Layers */}
            <path d="M 100 12 C 130 8 170 14 190 18 L 186 50 C 165 46 130 42 100 48 Z" fill="url(#bookPageRight)" opacity="0.95" />
            <path d="M 100 15 C 128 12 165 18 182 22 L 178 52 C 162 48 128 44 100 50 Z" fill="#FEF3C7" opacity="0.7" />

            {/* Book Cover Edge Rim */}
            <path d="M 8 20 C 30 16 70 10 100 14 C 130 10 170 16 192 20 L 188 56 C 160 52 130 46 100 52 C 70 46 40 52 12 56 Z" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
            
            {/* Page text line accents */}
            <line x1="30" y1="26" x2="85" y2="22" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />
            <line x1="32" y1="32" x2="83" y2="28" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />
            <line x1="35" y1="38" x2="80" y2="34" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />

            <line x1="115" y1="22" x2="170" y2="26" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />
            <line x1="117" y1="28" x2="168" y2="32" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />
            <line x1="120" y1="34" x2="165" y2="38" stroke="#B45309" strokeWidth="1" strokeDasharray="2,3" />
          </svg>
          <span className="font-heading text-[10px] uppercase tracking-widest text-amber-400 font-semibold mt-0.5">
            Lumina Scientiae · Knowledge Illumination
          </span>
        </div>

        {/* Floating Interactive Language Badges around the Globe */}
        {orbitNodes.map((node) => {
          const lang = LANGUAGES.find((l) => l.code === node.langCode);
          if (!lang) return null;

          const isSelected = selectedLanguage.code === lang.code;

          // Compute cartesian coordinates on the circle
          const rad = (node.angle * Math.PI) / 180;
          const x = Math.cos(rad) * node.radius;
          const y = Math.sin(rad) * (node.radius * 0.85);

          return (
            <div
              key={lang.code}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              className="absolute z-30 transition-all duration-300 hover:z-40"
            >
              <button
                onClick={() => handlePlayLanguageAudio(lang)}
                className={`group flex items-center space-x-2 rounded-full border px-3 py-1.5 shadow-lg backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${
                  isSelected
                    ? 'border-amber-400 bg-amber-500/25 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.5)] ring-1 ring-amber-400'
                    : 'border-slate-700/80 bg-[#081229]/90 text-slate-200 hover:border-amber-400/50 hover:bg-[#0c1a3b]'
                }`}
              >
                <span className="text-base">{lang.flag}</span>
                <div className="flex flex-col text-left">
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-bold leading-tight tracking-wide group-hover:text-amber-300">
                      {lang.nativeName}
                    </span>
                    <Volume2 className="h-3 w-3 opacity-60 group-hover:opacity-100 group-hover:text-amber-400" />
                  </div>
                  <span className="text-[10px] text-slate-400 group-hover:text-slate-200 leading-none">
                    {lang.slogan}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Speech Pronunciation Feedback Bar */}
      {activeAudioMessage && (
        <div className="mt-8 z-30 flex items-center space-x-2 rounded-full border border-amber-500/40 bg-[#0A132C]/95 px-4 py-2 text-xs text-amber-200 shadow-2xl backdrop-blur animate-fade-in">
          <Sparkles className="h-4 w-4 text-amber-400 animate-spin" />
          <span className="font-medium">{activeAudioMessage}</span>
        </div>
      )}

      {/* Instruction hint */}
      <div className="mt-8 flex items-center space-x-2 text-[11px] text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping"></span>
        <span>Click any language badge to hear authentic native pronunciation</span>
      </div>
    </div>
  );
};
