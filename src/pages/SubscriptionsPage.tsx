import React, { useState } from 'react';
import { Calendar, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { INITIAL_SUBSCRIPTION_PLANS } from '../data/mockData';

export const SubscriptionsPage: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan-01');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);
  const [subscribed, setSubscribed] = useState(false);

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      if (selectedDays.length > 1) setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800/80 rounded-3xl p-8 text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-1">
          <Sparkles className="w-4 h-4" /> RECURRING FRESH MEAT PASS
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Protein Cuts Subscriptions</h1>
        <p className="text-xs sm:text-sm text-neutral-300">
          Automate your high-protein diet or weekly family meat supply. Enjoy guaranteed morning 6 AM slots, zero delivery fees, and up to 20% discount.
        </p>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INITIAL_SUBSCRIPTION_PLANS.map((plan) => (
          <div
            key={plan.id}
            onClick={() => setSelectedPlanId(plan.id)}
            className={`bg-[#0B1A10] border rounded-3xl p-6 flex flex-col justify-between space-y-6 cursor-pointer transition ${
              selectedPlanId === plan.id
                ? 'border-emerald-500 bg-emerald-950/40 shadow-2xl shadow-emerald-950'
                : 'border-emerald-900/60 hover:border-emerald-700/80'
            }`}
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-white">{plan.title}</h3>
                {plan.badge && (
                  <span className="bg-amber-400 text-black text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-400">{plan.tagline}</p>

              <div className="my-4 pt-4 border-t border-emerald-900/60">
                <div className="text-2xl font-black text-white">
                  ₹{plan.pricePerMonth} <span className="text-xs text-neutral-400 font-normal">/ month</span>
                </div>
                <div className="text-xs text-emerald-400 font-bold">{plan.savings}</div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-300">
                {plan.itemsIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs font-semibold text-neutral-400 border-t border-emerald-900/60 pt-3">
              Target: <strong className="text-white">{plan.recommendedFor}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Customize Delivery Schedule */}
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6 max-w-2xl mx-auto space-y-6">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" /> Choose Preferred Weekly Delivery Days
        </h3>

        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {days.map((day) => {
            const isSelected = selectedDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`flex-1 py-3 px-2 rounded-2xl text-xs font-bold border transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F7B3A] border-emerald-500 text-white shadow-lg'
                    : 'bg-black/60 border-emerald-900 text-neutral-400 hover:text-white'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {subscribed ? (
          <div className="bg-emerald-950/80 border border-emerald-600/50 p-4 rounded-2xl text-center text-xs text-emerald-300 font-bold space-y-1">
            🎉 Subscription Activated Successfully!
            <div className="text-[11px] text-neutral-300 font-normal">
              Your first delivery is scheduled for tomorrow at 6:00 AM.
            </div>
          </div>
        ) : (
          <button
            onClick={() => setSubscribed(true)}
            className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-950"
          >
            Confirm & Start Subscription <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
