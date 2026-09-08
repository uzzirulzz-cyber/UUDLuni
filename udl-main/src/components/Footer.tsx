import React from 'react';
import { BookOpen, Globe, Mail, Phone, MapPin, Send } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="border-t border-amber-500/20 bg-[#030611] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2">
            <div 
              onClick={() => onNavigateSection('home')}
              className="group flex cursor-pointer items-center space-x-3.5"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                <img 
                  src="/logo.png" 
                  alt="University of Diverse Languages Logo" 
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 object-contain filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-sm font-bold tracking-wider text-white">
                  UNIVERSITY
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-amber-300 uppercase">
                  OF DIVERSE LANGUAGES
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400 max-w-sm">
              Empowering learners worldwide through multilingual proficiency, classical literary appreciation, and futuristic AI-accelerated language immersion.
            </p>

            <div className="mt-5 rounded-xl border border-amber-500/20 bg-[#060D1F] p-3 text-[11px] text-slate-400">
              <span className="block font-semibold text-amber-300">Global Academic Network</span>
              <span>Serving students across 120+ countries through accredited online programs and localized immersion hubs.</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-amber-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-xs">
              {['Home', 'Courses', 'Admissions', 'About Us', 'Pricing'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigateSection(item.toLowerCase().replace(' ', ''))}
                    className="hover:text-amber-300 transition"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-amber-400">
              Resources
            </h4>
            <ul className="mt-4 space-y-2 text-xs">
              {['Academic Blog', 'FAQ Directory', 'Help Center', 'Privacy Policy', 'Terms of Academic Service'].map((item) => (
                <li key={item}>
                  <a
                    href="#resources"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-amber-300 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Column */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-amber-400">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="text-slate-300">support@udl.edu</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="text-slate-300">+92 (51) 123 4567</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1 text-slate-300">
                  <span className="font-semibold text-white">Global Headquarters:</span>
                  <span>NYC, LA. ZIP 00010</span>
                  <span className="text-[11px] text-slate-400 mt-1">Regional: Islamabad, Pakistan & Global Cloud Campus</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-6 text-[11px] text-slate-500">
          <p>© 2026 University of Diverse Languages. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 font-serif italic text-amber-300/80">
            One University. Many Languages. A Global Community.
          </p>
        </div>

      </div>
    </footer>
  );
};
