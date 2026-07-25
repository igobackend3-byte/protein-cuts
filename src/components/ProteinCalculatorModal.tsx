import React, { useState } from 'react';
import { X, Dumbbell, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProteinCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
}

export const ProteinCalculatorModal: React.FC<ProteinCalculatorModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct
}) => {
  const [weightKg, setWeightKg] = useState<number>(70);
  const [goal, setGoal] = useState<'muscle' | 'fatloss' | 'maintenance'>('muscle');
  const [activity, setActivity] = useState<'sedentary' | 'moderate' | 'athlete'>('athlete');
  const [calculatedTarget, setCalculatedTarget] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    let multiplier = 1.4;
    if (goal === 'muscle') multiplier = activity === 'athlete' ? 2.2 : 1.8;
    else if (goal === 'fatloss') multiplier = 1.8;
    else multiplier = 1.4;

    const target = Math.round(weightKg * multiplier);
    setCalculatedTarget(target);
  };

  const getRecommendedProducts = () => {
    return products.filter((p) => p.category === 'chicken' || p.category === 'fish' || p.category === 'combo-packs').slice(0, 3);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B1A10] border border-emerald-800/60 rounded-3xl max-w-xl w-full p-6 text-white relative shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-300 hover:text-white hover:border-emerald-500 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 bg-emerald-950 border border-emerald-700/60 px-3 py-1 rounded-full text-xs font-bold text-emerald-400">
            <Dumbbell className="w-4 h-4 text-emerald-400" />
            NUTRITION & MACRO ASSISTANT
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Daily Protein Intake Calculator</h2>
          <p className="text-xs text-neutral-300">
            Find your precise daily protein requirement based on body weight, fitness goals, and training intensity.
          </p>
        </div>

        <form onSubmit={handleCalculate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">Body Weight (kg)</label>
            <input
              type="number"
              min={30}
              max={180}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full bg-black border border-emerald-800/80 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">Primary Fitness Goal</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'muscle', label: 'Muscle Building' },
                { id: 'fatloss', label: 'Fat Loss & Lean' },
                { id: 'maintenance', label: 'General Health' }
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id as any)}
                  className={`p-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    goal === g.id
                      ? 'bg-[#0F7B3A] border-emerald-400 text-white'
                      : 'bg-emerald-950/40 border-emerald-900 text-neutral-300 hover:text-white'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">Activity Level</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'sedentary', label: 'Light Exercise' },
                { id: 'moderate', label: '3-4 Workouts/Wk' },
                { id: 'athlete', label: 'Heavy Athlete / Gym' }
              ].map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setActivity(act.id as any)}
                  className={`p-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    activity === act.id
                      ? 'bg-[#0F7B3A] border-emerald-400 text-white'
                      : 'bg-emerald-950/40 border-emerald-900 text-neutral-300 hover:text-white'
                  }`}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer shadow-lg shadow-emerald-950"
          >
            Calculate Protein Goal
          </button>
        </form>

        {calculatedTarget !== null && (
          <div className="bg-emerald-950/80 border border-emerald-600/60 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider">Your Recommended Daily Target</div>
                <div className="text-3xl font-black text-white">{calculatedTarget}g <span className="text-xs text-emerald-400 font-normal">Pure Protein / day</span></div>
              </div>
              <Sparkles className="w-8 h-8 text-emerald-400" />
            </div>

            <div className="text-xs text-neutral-300 leading-relaxed border-t border-emerald-800/60 pt-3 space-y-2">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Suggested Daily Meat Intake:
              </div>
              <p className="text-xs text-neutral-300">
                To reach {calculatedTarget}g protein, you need approx. <strong>{Math.round((calculatedTarget / 31) * 100)}g</strong> of fresh Chicken Breast or <strong>{Math.round((calculatedTarget / 26) * 100)}g</strong> of Seer Fish steaks per day.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Recommended Cuts in Catalog:</div>
              <div className="space-y-2">
                {getRecommendedProducts().map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(prod);
                    }}
                    className="p-2.5 bg-black/60 border border-emerald-800/50 hover:border-emerald-400 rounded-xl flex items-center justify-between transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-9 h-9 rounded-lg object-cover" />
                      <div>
                        <div className="text-xs font-bold text-white line-clamp-1">{prod.name}</div>
                        <div className="text-[10px] text-emerald-400 font-semibold">{prod.nutrition.protein} per serving</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
