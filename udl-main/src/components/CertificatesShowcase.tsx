import React, { useState } from 'react';
import { Award, ShieldCheck, Download, ExternalLink, CheckCircle, Sparkles, QrCode } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CertificatesShowcase: React.FC = () => {
  const [showFullDiplomaModal, setShowFullDiplomaModal] = useState(false);
  const [verifiedCode, setVerifiedCode] = useState('UDL-VERIFY-2026-ENG-8841');
  const [verifiedStatus, setVerifiedStatus] = useState<string | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifiedCode.trim()) {
      setVerifiedStatus('Credential Valid: Issued to Ahmed by University of Diverse Languages with Distinction (96.4%). Accredited under CEFR C1 Level.');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  return (
    <section id="certificates" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          
          {/* Left Narrative & Credential Verification */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              ACCREDITED CREDENTIALS
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Internationally Recognized Diplomas & Certificates
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Every course completion grants an official UDL Diploma with verifiable cryptographic proof. Boost your resume, attach to your LinkedIn profile, and submit to university admissions worldwide.
            </p>

            {/* Benefit Checkpoints */}
            <div className="mt-6 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Aligned with European Common Framework of Reference for Languages (CEFR A1–C2)</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Instant QR-Code verification link for international employers and embassies</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Digital PDF diploma and high-resolution printable parchment edition</span>
              </div>
            </div>

            {/* Interactive Verification Lookup */}
            <div className="mt-8 rounded-2xl border border-slate-800 bg-[#081126]/90 p-4 backdrop-blur">
              <p className="text-xs font-bold text-white mb-2 flex items-center space-x-1.5">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                <span>Verify Credential Authenticity</span>
              </p>
              <form onSubmit={handleVerify} className="flex gap-2">
                <input
                  type="text"
                  value={verifiedCode}
                  onChange={(e) => setVerifiedCode(e.target.value)}
                  placeholder="Enter Certificate ID (e.g. UDL-VERIFY-...)"
                  className="flex-1 rounded-lg border border-slate-700 bg-[#060C1B] px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
                >
                  Verify
                </button>
              </form>
              {verifiedStatus && (
                <div className="mt-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 p-2.5 text-[11px] text-emerald-300">
                  {verifiedStatus}
                </div>
              )}
            </div>
          </div>

          {/* Right: Interactive Certificate Parchment Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div 
              onClick={() => setShowFullDiplomaModal(true)}
              className="group relative cursor-pointer w-full max-w-md rounded-2xl border-2 border-amber-500/40 bg-gradient-to-br from-[#0e1d42] via-[#091533] to-[#050C1D] p-6 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:border-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.3)]"
            >
              {/* Gold Ornament Rim */}
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-amber-500/20"></div>

              {/* Certificate Header */}
              <div className="text-center relative z-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center">
                  <img 
                    src="/logo.png" 
                    alt="University of Diverse Languages Official Seal" 
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 object-contain filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-transform group-hover:scale-105"
                  />
                </div>
                <h4 className="mt-3 font-heading text-sm tracking-widest text-amber-300 uppercase font-bold">
                  University of Diverse Languages
                </h4>
                <p className="text-[10px] tracking-widest text-slate-400 uppercase">
                  Faculty of International Linguistics & Humanities
                </p>

                <div className="my-3 h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>

                <p className="text-[10px] text-slate-300 italic">This is to officially certify that</p>
                <h3 className="font-heading text-lg font-bold text-white mt-0.5">
                  Ahmed
                </h3>
                <p className="text-[10px] text-slate-300 italic">has successfully attained the distinction of</p>
                
                <p className="mt-1 font-heading text-xs font-bold text-amber-400">
                  Diploma in Advanced Academic English (CEFR C1)
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[10px] text-slate-400">
                  <div>
                    <span className="block font-mono text-[9px]">DATE: AUG 14, 2026</span>
                    <span className="block text-emerald-400 font-bold">DISTINCTION (96.4%)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <QrCode className="h-6 w-6 text-amber-300/80" />
                    <span className="font-mono text-[8px] text-slate-500">UDL-VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Hover Badge */}
              <div className="mt-4 flex items-center justify-center space-x-1 text-xs font-semibold text-amber-400 group-hover:underline">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Click to view & download official parchment</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Full Diploma Modal */}
      {showFullDiplomaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl border border-amber-500/60 bg-[#070F22] p-8 shadow-2xl">
            <button
              onClick={() => setShowFullDiplomaModal(false)}
              className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              ✕
            </button>

            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center">
                <img 
                  src="/logo.png" 
                  alt="University of Diverse Languages Official Seal" 
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 object-contain filter drop-shadow-[0_0_20px_rgba(59,130,246,0.7)]"
                />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-amber-300">
                Official University Diploma
              </h3>
              <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
                University of Diverse Languages · Senate Resolution #4092
              </p>
              
              <div className="my-6 rounded-2xl border border-amber-500/30 bg-[#050B1A] p-6 text-center">
                <p className="text-xs text-slate-400">Awarded to</p>
                <h4 className="font-heading text-2xl font-extrabold text-white mt-1">
                  Ahmed
                </h4>
                <p className="text-xs text-amber-400 font-semibold mt-2">
                  Diploma in Advanced Academic English (CEFR C1 Level)
                </p>
                <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                  Having completed all rigorous linguistic curricula, oral viva voce examinations, and capstone translation theses with an aggregate score of 96.4%.
                </p>
                <div className="mt-6 flex justify-around text-left text-xs border-t border-slate-800 pt-4">
                  <div>
                    <span className="text-[10px] text-slate-500 block">PROVOST SIGNATURE</span>
                    <span className="font-serif italic text-amber-300 font-bold">Prof. Alistair Vance, Ph.D.</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">REGISTRATION NUMBER</span>
                    <span className="font-mono text-slate-300">UDL-STD-2026-9812</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    confetti({ particleCount: 60, spread: 70 });
                    alert('Certificate PDF downloaded successfully to your device.');
                  }}
                  className="flex items-center space-x-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download High-Res PDF</span>
                </button>
                <button
                  onClick={() => setShowFullDiplomaModal(false)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
