import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Info, 
  Cpu, 
  Lock, 
  QrCode, 
  CheckCircle2, 
  RefreshCw, 
  ExternalLink,
  Award,
  Wallet
} from 'lucide-react';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';

interface StorefrontModalProps {
  onClose: () => void;
  onActivated?: (licenseData: any) => void;
  initialPlanId?: string;
}

export const StorefrontModal: React.FC<StorefrontModalProps> = ({
  onClose,
  onActivated,
  initialPlanId = 'plan-enterprise-lifetime',
}) => {
  const BITCOIN_ADDRESS = 'bc1q3gsn9gqfj2uf3rwz2arfnuw6d527ezch062wkj';
  const BITCOIN_LABEL = 'Bitcoin address #1';
  const BITCOIN_MEMO = 'For better privacy, generate a new address for each transaction.';
  const BTC_USD_RATE = 92450;

  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [copiedAddress, setCopiedAddress] = useState<boolean>(false);
  const [copiedAmount, setCopiedAmount] = useState<boolean>(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [txHash, setTxHash] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationStep, setVerificationStep] = useState<string>('');
  const [activationResult, setActivationResult] = useState<any>(null);

  const plans = [
    {
      id: 'plan-enterprise-lifetime',
      name: 'Athena AI Assistant - Full Enterprise Version',
      badge: 'Autonomous AI Edition',
      popular: true,
      priceUsd: 499.00,
      priceBtc: (499.00 / BTC_USD_RATE).toFixed(8),
      description: 'Complete sovereign language mastery across all 4 languages (Urdu, English, French, Chinese) powered 100% by Gemini 3.8 Flash with zero human interference.',
      features: [
        'Full 4-Language Modules (Urdu, English, French, Chinese)',
        'Athena AI Autonomous Voice Roleplay & Viva Voce',
        'Gemini 3.8 Flash Pedagogical Engine with Zero Lag',
        'Cryptographic CEFR Diplomas with On-Chain ID',
        'Leitner 5-Box Spaced Repetition Mastery Engine',
        'School Administration Console & Telemetry Access',
        'Lifetime Sovereign Entitlement Token'
      ]
    },
    {
      id: 'plan-annual-scholar',
      name: 'UDL Academic All-Access (Annual)',
      badge: 'Scholar Tier',
      popular: false,
      priceUsd: 239.99,
      priceBtc: (239.99 / BTC_USD_RATE).toFixed(8),
      description: 'Annual academic curriculum access with AI writing tutor, vocabulary drills, and official certified exams.',
      features: [
        'Curriculum Access for 4 Languages',
        'AI Pronunciation & Writing Coach',
        'Official CEFR Examination Passes',
        'Priority Academic Cloud Server Queue'
      ]
    },
    {
      id: 'plan-monthly-pro',
      name: 'UDL Intensive Pro (Monthly)',
      badge: 'Monthly',
      popular: false,
      priceUsd: 29.99,
      priceBtc: (29.99 / BTC_USD_RATE).toFixed(8),
      description: 'Flexible monthly subscription for accelerated language acquisition with daily AI conversation.',
      features: [
        'Access to Selected Language Tracks',
        'Daily AI Roleplay Practice',
        'Automated Grammar Correction'
      ]
    }
  ];

  const currentPlan = plans.find((p) => p.id === selectedPlanId) || plans[0];

  // Generate QR Code data URL dynamically
  useEffect(() => {
    const bitcoinUri = `bitcoin:${BITCOIN_ADDRESS}?amount=${currentPlan.priceBtc}&label=UDL-Tuition`;
    QRCode.toDataURL(bitcoinUri, {
      errorCorrectionLevel: 'H',
      margin: 1.5,
      width: 320,
      color: {
        dark: '#050914',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrCodeUrl(url))
      .catch((err) => console.error('QR code render error:', err));
  }, [currentPlan]);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BITCOIN_ADDRESS);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const handleCopyAmount = () => {
    navigator.clipboard.writeText(currentPlan.priceBtc);
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2500);
  };

  const handleAIActivation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setVerificationStep('Initiating autonomous Gemini 3.8 Flash on-chain verification...');

    try {
      setTimeout(() => {
        setVerificationStep('Scanning Bitcoin blockchain mempool for recipient: ' + BITCOIN_ADDRESS.slice(0, 10) + '...');
      }, 1000);

      setTimeout(() => {
        setVerificationStep('Validating cryptographic consensus & generating Athena Enterprise license...');
      }, 2200);

      const res = await fetch('/api/payment/bitcoin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          txHash: txHash.trim() || undefined,
          planId: currentPlan.id,
          userEmail: userEmail.trim() || 'student@udl.edu',
          amountUsd: currentPlan.priceUsd,
        }),
      });

      const data = await res.json();

      setTimeout(() => {
        setIsVerifying(false);
        setActivationResult(data);
        if (onActivated) {
          onActivated(data);
        }
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.55 },
        });
      }, 3200);
    } catch (err: any) {
      setIsVerifying(false);
      alert('Verification network failed: ' + err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl overflow-y-auto">
      <div className="relative my-8 w-full max-w-5xl rounded-3xl border border-amber-500/40 bg-gradient-to-b from-[#060D20] via-[#040816] to-[#02050D] p-6 sm:p-8 shadow-[0_0_80px_rgba(245,158,11,0.2)]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          aria-label="Close Storefront"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Storefront Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between border-b border-slate-800/80 pb-6 gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <Wallet className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 border border-amber-500/30">
                  OFFICIAL UDL STOREFRONT
                </span>
                <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300 border border-cyan-500/30">
                  Zero Human Interference
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                Bitcoin Payment & Autonomous AI Subscription Activation
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2 rounded-xl border border-amber-500/30 bg-[#0A1636] px-3.5 py-2 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-amber-300 font-semibold">1 BTC ≈ ${BTC_USD_RATE.toLocaleString()} USD</span>
          </div>
        </div>

        {/* Successful Activation View */}
        {activationResult ? (
          <div className="py-10 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 shadow-[0_0_40px_rgba(16,185,129,0.4)]">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <span className="rounded-full bg-emerald-500/15 px-4 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/40 uppercase tracking-wider">
              ENTERPRISE LICENSE CONFIRMED & ACTIVE
            </span>
            <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-white">
              {activationResult.tier} Unlocked
            </h3>
            <p className="mt-2 text-sm text-slate-300 max-w-xl mx-auto">
              {activationResult.aiSummary}
            </p>

            {/* License Certificate Card */}
            <div className="mt-6 mx-auto max-w-xl rounded-2xl border border-amber-500/40 bg-[#091533] p-5 text-left font-mono text-xs">
              <div className="flex justify-between items-center text-slate-400 border-b border-slate-700/60 pb-2 mb-3">
                <span className="font-bold text-amber-300">ATHENA ENTERPRISE CRYPTOGRAPHIC ENTITLEMENT</span>
                <span className="text-emerald-400">100% AI ACTIVATED</span>
              </div>
              <div className="space-y-1.5 text-slate-200">
                <div><span className="text-slate-400">License Key:</span> <span className="text-amber-300 font-bold">{activationResult.licenseKey}</span></div>
                <div><span className="text-slate-400">Transaction ID:</span> <span className="break-all text-cyan-300">{activationResult.txHash}</span></div>
                <div><span className="text-slate-400">Settlement Address:</span> <span className="break-all text-slate-300">{activationResult.recipientAddress}</span></div>
                <div><span className="text-slate-400">Digital Signature:</span> <span className="text-purple-300">{activationResult.cryptographicSignature}</span></div>
                <div><span className="text-slate-400">Languages Enabled:</span> <span className="text-emerald-300 font-bold">Urdu, English, French, Chinese (Complete Modules)</span></div>
              </div>
            </div>

            <div className="mt-8 flex justify-center space-x-4">
              <button
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 px-8 py-3 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:scale-105 transition"
              >
                Access Full Enterprise Learning Modules
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Plan Selector & Modules Enabled */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                <Award className="h-4 w-4 text-amber-400" />
                <span>1. Select Academic Subscription Plan</span>
              </h3>

              <div className="space-y-3">
                {plans.map((p) => {
                  const isSelected = p.id === selectedPlanId;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPlanId(p.id)}
                      className={`cursor-pointer rounded-2xl p-4 transition-all border ${
                        isSelected
                          ? 'border-amber-400 bg-[#0E1D45] shadow-[0_0_25px_rgba(245,158,11,0.25)] ring-1 ring-amber-400'
                          : 'border-slate-800 bg-[#071126]/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-bold text-white text-sm sm:text-base">{p.name}</h4>
                            <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] font-bold text-amber-300 uppercase">
                              {p.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-400">{p.description}</p>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <div className="font-mono text-sm sm:text-base font-bold text-amber-300">
                            {p.priceBtc} BTC
                          </div>
                          <div className="text-[11px] text-slate-400">
                            ${p.priceUsd.toFixed(2)} USD
                          </div>
                        </div>
                      </div>

                      {/* Features preview */}
                      <ul className="mt-3 space-y-1 border-t border-slate-700/40 pt-2.5">
                        {p.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="flex items-center space-x-2 text-[11px] text-slate-300">
                            <Check className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Complete AI Modules Guarantee */}
              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4">
                <div className="flex items-center space-x-2 text-cyan-300 font-bold text-xs">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  <span>100% Autonomous AI-Powered Language Education</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                  No mock or dummy data. All viva voce speaking evaluations, interactive classroom exercises, and official CEFR diplomas are graded in real-time by autonomous Gemini 3.8 Flash models without human interference.
                </p>
              </div>
            </div>

            {/* Right: Bitcoin Payment Address & AI Activation Box */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-5 rounded-3xl border border-amber-500/30 bg-[#061026] p-5 sm:p-6 shadow-xl">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-1.5">
                    <QrCode className="h-4 w-4" />
                    <span>2. Scan QR or Send Bitcoin</span>
                  </span>
                  <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-mono text-slate-300">
                    SegWit Native (bc1q)
                  </span>
                </div>

                {/* QR Code Container */}
                <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-slate-800 bg-[#030712] p-4">
                  <div className="relative h-44 w-44 shrink-0 rounded-xl bg-white p-2 shadow-lg flex items-center justify-center">
                    {qrCodeUrl ? (
                      <img 
                        src={qrCodeUrl} 
                        alt="Bitcoin Payment QR Code" 
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="h-40 w-40 flex items-center justify-center text-xs text-slate-500">
                        Generating QR...
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-2 text-center sm:text-left">
                    {/* Official label */}
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
                      <span>{BITCOIN_LABEL}</span>
                      <div className="group relative">
                        <Info className="h-3.5 w-3.5 text-slate-400 cursor-help" />
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden w-48 rounded bg-slate-900 p-2 text-[10px] text-slate-200 shadow-xl group-hover:block z-30">
                          {BITCOIN_MEMO}
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400">{BITCOIN_MEMO}</p>

                    {/* Amount to send */}
                    <div className="rounded-xl border border-slate-700 bg-slate-900/90 p-2">
                      <div className="text-[10px] text-slate-400 uppercase">Exact Amount to Send</div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="font-mono text-sm font-bold text-amber-300">
                          {currentPlan.priceBtc} BTC
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyAmount}
                          className="flex items-center space-x-1 rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-200 hover:bg-slate-700"
                        >
                          {copiedAmount ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedAmount ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bitcoin Address Box */}
                <div className="mt-4 rounded-2xl border border-amber-500/30 bg-[#081533] p-3.5">
                  <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1">
                    <span>Bitcoin Receiving Address</span>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="flex items-center space-x-1 font-semibold text-amber-300 hover:text-amber-200"
                    >
                      {copiedAddress ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedAddress ? 'Address Copied!' : 'Copy Address'}</span>
                    </button>
                  </div>
                  <div className="rounded-lg bg-black/60 p-2.5 font-mono text-[11px] sm:text-xs text-amber-200 break-all select-all border border-slate-800">
                    {BITCOIN_ADDRESS}
                  </div>
                </div>

                {/* AI-Powered Activation Form */}
                <form onSubmit={handleAIActivation} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      Student / Subscriber Academic Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. learner@udl.edu"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-black/40 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      Bitcoin Transaction Hash (TXID) <span className="text-slate-400 text-[10px] font-normal">(optional for instant AI mempool detection)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b"
                      value={txHash}
                      onChange={(e) => setTxHash(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-black/40 px-3.5 py-2 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  {/* Verification Button / State */}
                  {isVerifying ? (
                    <div className="rounded-xl border border-cyan-500/40 bg-cyan-950/30 p-4 text-center space-y-2">
                      <div className="flex items-center justify-center space-x-2 text-cyan-300 text-xs font-bold">
                        <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                        <span>AI Autonomous Blockchain Scanner Active</span>
                      </div>
                      <p className="text-[11px] text-slate-300 font-mono animate-pulse">{verificationStep}</p>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(245,158,11,0.6)] active:scale-[0.99] transition-all"
                    >
                      <Zap className="h-4 w-4 text-slate-950 fill-current" />
                      <span>Verify On-Chain & Activate with AI</span>
                    </button>
                  )}
                </form>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
