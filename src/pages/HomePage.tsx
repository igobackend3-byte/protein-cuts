import React, { useState, useEffect } from 'react';
import {
  Flame,
  ArrowRight,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  ChefHat
} from 'lucide-react';
import { Hero3DCanvas } from '../components/Hero3DCanvas';
import { ProductCard } from '../components/ProductCard';
import { Product, ProductWeightOption } from '../types';
import { INITIAL_SUBSCRIPTION_PLANS, INITIAL_RECIPES } from '../data/mockData';

interface HomePageProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
  onNavigate: (path: string) => void;
  products: Product[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProduct,
  onAddToCart,
  onNavigate,
  products
}) => {
  const [counterCount, setCounterCount] = useState(1420);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounterCount((prev) => prev + Math.floor(Math.random() * 2));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const categoryCards = [
    { title: 'Fresh Chicken', path: '/category/chicken', icon: '🍗', count: '12 Cuts', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80' },
    { title: 'Goat Mutton', path: '/category/mutton', icon: '🥩', count: '8 Cuts', image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=600&q=80' },
    { title: 'Seafood & Fish', path: '/category/fish', icon: '🐟', count: '15 Varieties', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
    { title: 'Sun-Dried Fish', path: '/category/dry-fish', icon: '🦐', count: '6 Packs', image: 'https://images.unsplash.com/photo-1510130387422-82ebd3c28d2a?auto=format&fit=crop&w=600&q=80' },
    { title: 'Farm Eggs', path: '/category/eggs', icon: '🥚', count: '5 Varieties', image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80' },
    { title: 'Ready to Cook', path: '/category/ready-to-cook', icon: '🍢', count: '10 Specials', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80' },
    { title: 'Combo Packs', path: '/category/combo-packs', icon: '🎁', count: '20% Off', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
    { title: 'Subscriptions', path: '/subscriptions', icon: '📦', count: 'Save ₹600/mo', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80' }
  ];

  const bestSellers = products.filter((p) => p.isBestSeller);
  const flashDeals = products.filter((p) => p.isFlashOffer || p.discountPercentage >= 14);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Full-Screen Interactive 3D Hero Banner */}
      <section className="relative w-full min-h-[85vh] bg-black text-white flex items-center overflow-hidden border-b border-emerald-900/60">
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-950/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800/80 px-3.5 py-1.5 rounded-full text-xs text-emerald-400 font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              iGO ECOSYSTEM • FRESH CUT ON ORDER
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]">
              PURE FARM FRESH CUTS.<br />
              <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                30-MIN EXPRESS
              </span> COLD CHAIN.
            </h1>

            <p className="text-neutral-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Experience India’s finest antibiotic-free Chicken, pasture-fed Mutton, wild seafood, and gym protein plans. Hand-trimmed by master butchers, chilled at 0-4°C, and delivered to your kitchen in 30 minutes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('/category/chicken')}
                className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black px-7 py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shadow-xl shadow-emerald-950"
              >
                Order Fresh Cuts Now <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/subscriptions')}
                className="bg-[#0B1A10] hover:bg-emerald-950 text-neutral-200 border border-emerald-800/80 font-bold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2"
              >
                Explore Gym Protein Plans <Sparkles className="w-4 h-4 text-amber-400" />
              </button>
            </div>

            {/* Live Stats Counter Banner */}
            <div className="pt-6 border-t border-emerald-900/60 grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="text-2xl font-black text-white">{counterCount.toLocaleString()}+</div>
                <div className="text-[11px] text-neutral-400 font-medium">Orders Delivered Today</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-400">0-4°C</div>
                <div className="text-[11px] text-neutral-400 font-medium">Strict Cold Chain</div>
              </div>
              <div>
                <div className="text-2xl font-black text-amber-400">4.9 / 5.0</div>
                <div className="text-[11px] text-neutral-400 font-medium">10,000+ Verified Reviews</div>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Canvas Column */}
          <div className="lg:col-span-5 relative">
            <Hero3DCanvas />
          </div>
        </div>
      </section>

      {/* 2. Premium Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">EXPLORE BY CATEGORY</div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Fresh Protein Master Catalog</h2>
          </div>
          <button
            onClick={() => onNavigate('/category/chicken')}
            className="text-xs font-bold text-neutral-400 hover:text-white flex items-center gap-1 transition cursor-pointer"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categoryCards.map((cat) => (
            <button
              key={cat.title}
              onClick={() => onNavigate(cat.path)}
              className="group bg-[#0B1A10] border border-emerald-900/80 hover:border-emerald-500 rounded-2xl p-3 text-center transition duration-300 flex flex-col items-center justify-between shadow-lg hover:shadow-emerald-950/40 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden mb-2 relative bg-black">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <span className="absolute top-1 right-1 text-xs">{cat.icon}</span>
              </div>
              <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition line-clamp-1">
                {cat.title}
              </h3>
              <span className="text-[10px] text-neutral-400 font-medium">{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Flash Offers Marquee */}
      {flashDeals.length > 0 && (
        <section className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black py-6 border-y border-emerald-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0F7B3A] flex items-center justify-center text-white font-black animate-pulse">
                <Flame className="w-6 h-6 fill-white" />
              </div>
              <div>
                <h3 className="text-base font-black text-white uppercase tracking-wider">Today's Flash Meat Deals</h3>
                <p className="text-xs text-neutral-300">Limited quantity morning fresh cuts with instant extra discount</p>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar">
              {flashDeals.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => onSelectProduct(prod)}
                  className="bg-black/60 border border-emerald-800 hover:border-emerald-500 p-2.5 rounded-xl flex items-center gap-3 shrink-0 cursor-pointer transition"
                >
                  <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <div className="text-xs font-bold text-white line-clamp-1">{prod.name}</div>
                    <div className="text-xs text-emerald-400 font-black">₹{prod.basePrice} <span className="text-[10px] text-neutral-500 line-through">₹{prod.originalPrice}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Best Selling Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
              <Flame className="w-4 h-4 fill-amber-400" /> MOST POPULAR CUTS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Best Sellers Loved by Chef & Gym Bro</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* 5. iGO Quality Promise & Farm-to-Home Process */}
      <section className="bg-[#0B1A10] border-y border-emerald-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">UNCOMPROMISED HYGIENE</span>
            <h2 className="text-3xl font-black text-white tracking-tight">The iGO Farm-To-Home Cold Chain</h2>
            <p className="text-xs text-neutral-300">
              We never freeze our fresh cuts. From biosecure farms to air-conditioned dark stores, your order stays in 0-4°C chillers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              { step: '01', title: 'Biosecure Farms', desc: '100% antibiotic and steroid-free livestock raised on natural grain diets.' },
              { step: '02', title: 'Precision Butchery', desc: 'Hand-trimmed by certified master butchers in clean room environments.' },
              { step: '03', title: '0-4°C Vacuum Seal', desc: 'Insulated vacuum pouches preserve natural juices and eliminate bacteria.' },
              { step: '04', title: '30-Min Express Ride', desc: 'Delivered in thermal ice bags directly to your kitchen counter.' }
            ].map((st) => (
              <div key={st.step} className="bg-black/60 border border-emerald-900 rounded-2xl p-6 relative">
                <div className="text-3xl font-black text-emerald-500/30 mb-2">{st.step}</div>
                <h3 className="font-bold text-white text-base mb-2">{st.title}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Recipe Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
              <ChefHat className="w-4 h-4" /> CHEF INSPIRATIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Signature Meat Recipes</h2>
          </div>
          <button
            onClick={() => onNavigate('/recipes')}
            className="text-xs font-bold text-neutral-400 hover:text-white flex items-center gap-1 transition cursor-pointer"
          >
            Explore All Recipes <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_RECIPES.map((rec) => (
            <div
              key={rec.id}
              onClick={() => onNavigate('/recipes')}
              className="bg-[#0B1A10] border border-emerald-900/80 rounded-2xl overflow-hidden hover:border-emerald-500 transition cursor-pointer group shadow-xl"
            >
              <div className="relative aspect-16/9 bg-black overflow-hidden">
                <img
                  src={rec.image}
                  alt={rec.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0F7B3A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {rec.difficulty}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-bold text-white text-sm group-hover:text-emerald-300 transition">{rec.title}</h3>
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Prep: {rec.prepTime}</span>
                  <span>Protein: <strong className="text-emerald-400">{rec.protein}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Subscription Plans Preview */}
      <section className="bg-gradient-to-b from-[#0B1A10] to-black border-y border-emerald-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">AUTOMATED GYM & FAMILY SUPPLIES</span>
            <h2 className="text-3xl font-black text-white tracking-tight">Protein Cuts Subscriptions</h2>
            <p className="text-xs text-neutral-300">Save up to ₹1,200/month with zero delivery fees and priority morning slots.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-black/80 border border-emerald-900 hover:border-emerald-500 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative shadow-2xl"
              >
                {plan.badge && (
                  <span className="absolute top-4 right-4 bg-amber-400 text-black text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-white">{plan.title}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{plan.tagline}</p>

                  <div className="my-4 pt-4 border-t border-emerald-900">
                    <div className="text-2xl font-black text-white">₹{plan.pricePerMonth} <span className="text-xs text-neutral-500 font-normal">/ month</span></div>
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

                <button
                  onClick={() => onNavigate('/subscriptions')}
                  className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer shadow-lg shadow-emerald-950"
                >
                  Activate Subscription
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
