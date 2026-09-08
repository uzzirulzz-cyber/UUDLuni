import React from 'react';
import { Users, MonitorPlay, Calendar, DollarSign, Award, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      id: 'faculty',
      icon: Users,
      title: 'Multilingual Faculty',
      subtitle: 'Native & certified teachers',
      desc: 'Our professors hold advanced degrees from Oxford, Sorbonne, Salamanca, and Peking University, bringing authentic cultural immersion.'
    },
    {
      id: 'interactive',
      icon: MonitorPlay,
      title: 'Interactive Learning',
      subtitle: 'Engaging & modern methods',
      desc: 'Speech acoustic analysis, role-playing diplomatic simulations, and immediate feedback powered by our AI speech synthesis lab.'
    },
    {
      id: 'flexible',
      icon: Calendar,
      title: 'Flexible Schedule',
      subtitle: 'Learn at your own pace',
      desc: 'Access video modules 24/7, rewatch seminars on-demand, and attend live global cohort sessions across multiple time zones.'
    },
    {
      id: 'affordable',
      icon: DollarSign,
      title: 'Affordable Fees',
      subtitle: 'Quality education for everyone',
      desc: 'Transparent pricing with monthly membership options, institutional scholarships, and no hidden lab or graduation fees.'
    }
  ];

  return (
    <section id="about" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            ACADEMIC DISTINCTION
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl">
            University of Diverse Languages pairs centuries of classical academic rigor with cutting-edge multilingual technology.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative flex flex-col rounded-2xl border border-slate-800 bg-[#070F22]/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-[#0A142D] hover:shadow-[0_10px_25px_-5px_rgba(245,158,11,0.15)]"
              >
                {/* Glowing Icon Frame */}
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[inset_0_0_15px_rgba(245,158,11,0.15)] transition-transform group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="font-heading text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                
                <p className="mt-1 text-xs font-semibold text-amber-400/90">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
