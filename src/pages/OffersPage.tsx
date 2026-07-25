import React, { useState, useEffect } from 'react';
import { Flame, Sparkles, Tag, ShoppingBag, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Product, ProductWeightOption, ComboPack } from '../types';
import { SupabaseService } from '../lib/supabaseClient';

interface OffersPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
  onNavigate: (path: string) => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onNavigate
}) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 42 });
  const [combos] = useState<ComboPack[]>(() => SupabaseService.getComboPacks());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashSaleProducts = products.filter((p) => p.isFlashOffer || p.discountPercentage >= 14);

  const handleAddComboToCart = (combo: ComboPack) => {
    combo.items.forEach((item) => {
      const p = products.find((prod) => prod.id === item.productId);
      if (p) {
        onAddToCart(p, p.weightOptions[0], item.qty);
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-black px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Flame className="w-4 h-4 fill-black" /> FESTIVAL & GYM PROTEIN DROPS
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Exclusive Morning Fresh Meat & Seafood Deals
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Get up to 25% Off on premium antibiotic-free Chicken, wild seafood, goat mutton cuts, and 1-click combo packs. Delivered chilled at 0-4°C in 30 minutes.
          </p>
        </div>
      </div>

      {/* Live Flash Sale Section with Countdown */}
      <section className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-emerald-900">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0F7B3A] flex items-center justify-center text-white font-black animate-pulse shadow-lg">
              <Flame className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">LIMITED TIME DROPS</div>
              <h2 className="text-2xl font-black text-white tracking-tight">Flash Sale — Ends Soon!</h2>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2 bg-black/60 border border-emerald-800 px-4 py-2.5 rounded-2xl">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-neutral-400 font-bold uppercase">Ends in:</span>
            <div className="font-mono font-black text-white text-sm flex items-center gap-1">
              <span className="bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">{String(timeLeft.hours).padStart(2, '0')}h</span>:
              <span className="bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">{String(timeLeft.minutes).padStart(2, '0')}m</span>:
              <span className="bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>

        {/* Flash Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashSaleProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelectProduct(p)}
              className="bg-black/60 border border-emerald-900 hover:border-emerald-500 rounded-2xl p-4 flex flex-col justify-between space-y-4 cursor-pointer transition group shadow-xl"
            >
              <div className="relative aspect-16/10 rounded-xl overflow-hidden bg-black">
                <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  {p.discountPercentage}% OFF
                </span>
              </div>

              <div>
                <h3 className="font-bold text-white text-sm group-hover:text-emerald-300 transition line-clamp-1">{p.name}</h3>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-1">{p.shortDescription}</p>

                {/* Stock remaining bar */}
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-[10px] text-neutral-400 font-semibold">
                    <span>Stock Left: {p.stockQuantity} units</span>
                    <span className="text-amber-400">Selling Fast</span>
                  </div>
                  <div className="w-full bg-emerald-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full w-3/4 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-emerald-900">
                <div>
                  <div className="text-base font-black text-white">₹{p.basePrice}</div>
                  <div className="text-[10px] text-neutral-500 line-through">₹{p.originalPrice}</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(p, p.weightOptions[0], 1);
                  }}
                  className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase"
                >
                  Claim Deal
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1-Click Combo Packs Section */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-4 h-4" /> BUNDLE & SAVE
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Curated High-Protein Combo Packs</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="bg-[#0B1A10] border border-emerald-900 hover:border-emerald-500 rounded-3xl p-6 flex flex-col justify-between space-y-6 transition shadow-2xl relative"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="bg-amber-400 text-black text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {combo.badge}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-2">{combo.title}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{combo.tagline}</p>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-emerald-400">₹{combo.comboPrice}</div>
                  <div className="text-xs text-neutral-500 line-through">₹{combo.originalPrice}</div>
                  <div className="text-[11px] text-amber-300 font-bold mt-1">{combo.savings}</div>
                </div>
              </div>

              {/* Items List */}
              <div className="bg-black/40 border border-emerald-950 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">Items Included in this Combo:</div>
                {combo.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs text-neutral-300">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      {it.productName} ({it.weightLabel})
                    </span>
                    <span className="font-bold text-white">x{it.qty}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleAddComboToCart(combo)}
                className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-950"
              >
                <ShoppingBag className="w-4 h-4" /> Add Entire Combo To Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
