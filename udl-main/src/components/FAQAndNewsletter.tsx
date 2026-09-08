import React, { useState } from 'react';
import { ChevronDown, Mail, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/universityData';

export const FAQAndNewsletter: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [emailInput, setEmailInput] = useState('');
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribedMessage(`Thank you for subscribing! You will receive weekly polyglot tips and academic course updates at ${emailInput}.`);
      setEmailInput('');
      setTimeout(() => setSubscribedMessage(null), 6000);
    }
  };

  return (
    <section id="faq" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* FAQ Accordion Column (7 cols) */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              QUESTIONS & ADMISSIONS
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Everything you need to know about enrollment, tuition, certificates, and our Athena AI tutor.
            </p>

            <div className="mt-6 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-[#070F22]/90 backdrop-blur transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full items-center justify-between p-4 text-left text-xs font-bold text-slate-200 hover:text-amber-300 transition"
                    >
                      <div className="flex items-center space-x-2.5">
                        <HelpCircle className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>{faq.question}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-800/80 px-4 py-3 text-xs leading-relaxed text-slate-400 bg-[#050C1D]/60 animate-fade-in">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter Column (5 cols) matching the layout in image */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#0e1d42] via-[#091533] to-[#050C1D] p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">
                    Newsletter
                  </h3>
                  <p className="text-xs text-slate-400">
                    Get the latest courses, tips and updates.
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Join 45,000+ subscribers who receive our weekly polyglot gazette, including linguistic cultural breakdowns, free vocabulary flashcards, and seminar invitations.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="mt-6 flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-700 bg-[#060C1B] px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md hover:brightness-110 active:scale-95 transition"
                >
                  Subscribe ➔
                </button>
              </form>

              {subscribedMessage && (
                <div className="mt-4 flex items-start space-x-2 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{subscribedMessage}</span>
                </div>
              )}

              <div className="mt-6 flex items-center space-x-2 text-[11px] text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>No spam ever. Unsubscribe with one click anytime.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
