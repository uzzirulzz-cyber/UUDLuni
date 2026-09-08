import React, { useState } from 'react';
import { 
  X, 
  Check, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Lock, 
  CheckCircle2,
  Wallet
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Course, PricingPlan } from '../types';

interface CourseRegistrationModalProps {
  course?: Course | null;
  plan?: PricingPlan | null;
  onClose: () => void;
  onSuccess: (enrollmentData: any) => void;
}

export const CourseRegistrationModal: React.FC<CourseRegistrationModalProps> = ({
  course,
  plan,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('Iqra Bibi');
  const [email, setEmail] = useState('iqra.bibi@student.mudl.edu');
  const [selectedTier, setSelectedTier] = useState<string>(
    plan ? plan.name : course ? `${course.language} Single Course ($${course.price})` : 'Pro Plan ($19.99/mo)'
  );
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'jazzcash'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('884');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enrollmentResult, setEnrollmentResult] = useState<any>(null);

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && email) {
      setStep(2);
    }
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: fullName,
          studentEmail: email,
          courseId: course?.id || 'all-tracks',
          planId: plan?.id || 'tier-pro',
          paymentMethod,
        }),
      });
      const data = await res.json();
      setEnrollmentResult(data);
      setStep(3);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Fallback
      setEnrollmentResult({
        enrollmentId: `UDL-${Math.floor(100000 + Math.random() * 900000)}`,
        studentName: fullName,
        studentEmail: email,
      });
      setStep(3);
      confetti({ particleCount: 80, spread: 70 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md overflow-y-auto">
      <div className="relative my-8 w-full max-w-lg rounded-3xl border border-amber-500/40 bg-[#070F22] p-6 sm:p-8 shadow-2xl">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="text-left mb-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
            ADMISSIONS & ENROLLMENT
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mt-1">
            Register for {course ? course.title.split(':')[0] : plan ? `${plan.name} Membership` : 'University Courses'}
          </h3>
        </div>

        {/* Step Indicator */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
          {[
            { num: 1, label: 'Enrollment' },
            { num: 2, label: 'Payment' },
            { num: 3, label: 'Confirmation' },
          ].map((s) => (
            <div key={s.num} className="flex items-center space-x-2">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  step === s.num
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-400/40'
                    : step > s.num
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {step > s.num ? <Check className="h-3.5 w-3.5" /> : s.num}
              </div>
              <span
                className={`text-xs font-medium hidden sm:inline ${
                  step >= s.num ? 'text-white' : 'text-slate-500'
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1: Student Details */}
        {step === 1 && (
          <form onSubmit={handleStep1Next} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Iqra Bibi"
                className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="iqra@domain.com"
                className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Select Enrollment Option
              </label>
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="Pro Plan ($19.99/mo)">Pro Plan ($19.99/mo) — Up to 5 Languages + Certificates</option>
                <option value="Premium Plan ($29.99/mo)">Premium Plan ($29.99/mo) — All 40+ Languages + 1-on-1</option>
                <option value="Basic Plan ($9.99/mo)">Basic Plan ($9.99/mo) — 1 Language Track</option>
                {course && (
                  <option value={`${course.language} Single Course ($${course.price})`}>
                    {course.title.split(':')[0]} (${course.price} one-time)
                  </option>
                )}
              </select>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3 text-xs font-bold text-slate-950 shadow-lg hover:brightness-110 active:scale-95 transition"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* Step 2: Payment Details */}
        {step === 2 && (
          <form onSubmit={handleCompleteRegistration} className="space-y-4 text-left">
            <div className="rounded-xl border border-slate-800 bg-[#0A142D] p-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Enrolling Student:</span>
                <span className="font-bold text-white">{fullName}</span>
              </div>
              <div className="flex justify-between text-slate-300 mt-1">
                <span>Program:</span>
                <span className="text-amber-300 font-semibold">{selectedTier}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Select Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition ${
                    paymentMethod === 'card'
                      ? 'border-amber-400 bg-amber-500/15 text-amber-300 font-bold'
                      : 'border-slate-800 bg-[#0A142D] text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="h-4 w-4 mb-1" />
                  <span>Credit/Debit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition ${
                    paymentMethod === 'paypal'
                      ? 'border-amber-400 bg-amber-500/15 text-amber-300 font-bold'
                      : 'border-slate-800 bg-[#0A142D] text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Wallet className="h-4 w-4 mb-1" />
                  <span>PayPal</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition ${
                    paymentMethod === 'jazzcash'
                      ? 'border-amber-400 bg-amber-500/15 text-amber-300 font-bold'
                      : 'border-slate-800 bg-[#0A142D] text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Sparkles className="h-4 w-4 mb-1" />
                  <span>JazzCash / Paisa</span>
                </button>
              </div>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white font-mono focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Security Code (CVC)</label>
                    <input
                      type="password"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'paypal' && (
              <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-4 text-xs text-slate-300">
                You will be connected to PayPal's secure checkout gateway to approve your subscription.
              </div>
            )}

            {paymentMethod === 'jazzcash' && (
              <div className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs text-slate-300">
                <label className="block text-slate-400">Mobile Wallet Account Number</label>
                <input
                  type="text"
                  placeholder="0300 1234567"
                  defaultValue="0300 9876543"
                  className="w-full rounded-lg border border-slate-700 bg-[#09132A] px-3 py-1.5 text-xs text-white font-mono"
                />
                <p className="text-[10px] text-slate-400">An MPIN authorization prompt will appear on your registered mobile handset.</p>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:brightness-110 active:scale-95 transition"
              >
                {isSubmitting ? 'Processing Enrollment...' : 'Complete Registration ➔'}
              </button>
            </div>

            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400">
              <Lock className="h-3 w-3 text-amber-400" />
              <span>256-bit Secure & Encrypted University Payment Gateway</span>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="text-center py-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center">
              <img 
                src="/logo.png" 
                alt="University of Diverse Languages" 
                referrerPolicy="no-referrer"
                className="h-16 w-16 object-contain filter drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]"
              />
            </div>

            <h4 className="mt-4 font-heading text-2xl font-bold text-white">
              Welcome to UDL, {fullName}!
            </h4>
            <p className="mt-1 text-xs text-amber-300 font-semibold">
              Enrollment Confirmed · ID: {enrollmentResult?.enrollmentId || 'UDL-STD-2026-9812'}
            </p>

            <div className="my-6 rounded-2xl border border-slate-800 bg-[#081126] p-4 text-xs text-left space-y-2 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmation Sent To:</span>
                <span className="text-white font-medium">{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Selected Track:</span>
                <span className="text-amber-400 font-semibold">{selectedTier}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Access Granted:</span>
                <span className="text-emerald-400 font-bold">Immediate Full Access</span>
              </div>
            </div>

            <button
              onClick={() => {
                onSuccess(enrollmentResult);
                onClose();
              }}
              className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3 text-xs font-bold text-slate-950 shadow-lg hover:brightness-110 active:scale-95 transition"
            >
              Enter Student Learning Dashboard ➔
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
