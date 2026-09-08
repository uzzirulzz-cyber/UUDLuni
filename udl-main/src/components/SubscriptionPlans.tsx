import React, { useState } from 'react';
import { Check, Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';
import { PRICING_PLANS } from '../data/universityData';
import { PricingPlan } from '../types';

interface SubscriptionPlansProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({ onSelectPlan }) => {
  const [annualBilling, setAnnualBilling] = useState<boolean>(false);

  return (
    <section id="pricing" className="relative py-12 lg:py-20 overflow-hidden">
      {/* Mountain Landscape Backdrop Banner Frame */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card with Mountain Graphic Header */}
        <div className="relative mb-10 overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-[#0C1B3E] via-[#071126] to-[#0D1E45] p-8 shadow-2xl">
          {/* Subtle Mountain SVG background overlay */}
          <div className="pointer-events-none absolute inset-0 opacity-15">
            <svg className="h-full w-full object-cover" viewBox="0 0 1200 300" preserveAspectRatio="none">
              <polygon points="0,300 200,120 450,220 700,80 950,200 1200,110 1200,300" fill="#F59E0B" />
              <polygon points="0,300 150,180 350,260 550,140 850,240 1100,160 1200,300" fill="#38BDF8" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                TUITION & MEMBERSHIP
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Choose Your Subscription Plan
              </h2>
              <p className="mt-1 text-sm text-slate-300 max-w-xl">
                Flexible plans for every learner. Get started today with a 14-day risk-free money-back guarantee.
              </p>
            </div>

            {/* Monthly / Annual Toggle */}
            <div className="flex items-center space-x-3 rounded-full border border-slate-700 bg-slate-900/80 p-1.5 backdrop-blur">
              <button
                onClick={() => setAnnualBilling(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  !annualBilling ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnualBilling(true)}
                className={`flex items-center space-x-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  annualBilling ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Annual</span>
                <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const rawPrice = annualBilling ? plan.price * 0.8 : plan.price;
            const displayPrice = rawPrice.toFixed(2);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${
                  plan.popular
                    ? 'border-2 border-amber-400 bg-gradient-to-b from-[#0e1d42] via-[#091533] to-[#050c1f] shadow-[0_0_40px_rgba(245,158,11,0.25)] ring-1 ring-amber-400/50'
                    : 'border border-slate-800 bg-[#070F22]/90 hover:border-slate-700 shadow-xl'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-950 shadow-lg">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <span className="text-xs font-medium text-amber-400/90">
                      {plan.recommendedRole}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-400 min-h-[36px]">
                    {plan.description}
                  </p>

                  {/* Price Block */}
                  <div className="mt-6 flex items-baseline border-b border-slate-800 pb-6">
                    <span className="font-heading text-4xl font-extrabold text-white">
                      ${displayPrice}
                    </span>
                    <span className="ml-2 text-xs font-medium text-slate-400">
                      /{plan.period}
                    </span>
                    {annualBilling && (
                      <span className="ml-2 text-[10px] text-emerald-400 font-semibold">
                        (Billed yearly)
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan Action CTA Button */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className={`flex w-full items-center justify-center space-x-2 rounded-xl py-3 text-xs font-bold transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:brightness-110 active:scale-95'
                        : 'border border-slate-700 bg-slate-800/80 text-white hover:border-amber-500/50 hover:bg-slate-800 active:scale-95'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <p className="mt-2 text-center text-[10px] text-slate-500 flex items-center justify-center space-x-1">
                    <Shield className="h-3 w-3" />
                    <span>Cancel anytime · 14-day refund policy</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
