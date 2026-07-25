import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product, ProductWeightOption, ProductCategory } from '../types';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface CategoryPageProps {
  category: ProductCategory;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [boneFilter, setBoneFilter] = useState<'All' | 'Boneless' | 'With Bone'>('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'rating'>('recommended');

  const categoryTitles: Record<ProductCategory, { title: string; desc: string }> = {
    chicken: { title: 'Fresh Farm Chicken Cuts', desc: '100% Antibiotic-Free, vacuum sealed at 0-4°C' },
    mutton: { title: 'Pasture-Fed Goat Mutton', desc: 'Tender young goat cuts with rich flavor' },
    fish: { title: 'Wild Sea Fish & Freshwater Catch', desc: 'Descaled, gutted & sliced fresh every morning' },
    'dry-fish': { title: 'Sun-Dried Organic Seafood', desc: 'Traditional beach dried and hygienically packed' },
    eggs: { title: 'Farm Fresh & Country Eggs', desc: 'Rich golden yolks, zero antibiotic residues' },
    'ready-to-cook': { title: 'Marinated Ready-to-Cook Specials', desc: 'Pre-spiced chef cuts ready to grill in 10 minutes' },
    'combo-packs': { title: 'Protein Combo Value Packs', desc: 'Curated weekend bundles with up to 20% savings' },
    subscription: { title: 'Protein Subscription Plans', desc: 'Scheduled morning deliveries for gym & family' }
  };

  const currentInfo = categoryTitles[category] || { title: 'Fresh Cuts', desc: '100% Fresh Antibiotic-free cuts' };

  let filteredProducts = products.filter((p) => p.category === category);

  if (boneFilter !== 'All') {
    filteredProducts = filteredProducts.filter((p) =>
      boneFilter === 'Boneless' ? p.boneType === 'Boneless' : p.boneType !== 'Boneless'
    );
  }

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.basePrice - a.basePrice);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Category Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800/80 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="max-w-xl space-y-2 relative z-10">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">iGO PROTEIN CUTS</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">{currentInfo.title}</h1>
          <p className="text-xs sm:text-sm text-neutral-300">{currentInfo.desc}</p>
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
          <span className="font-bold uppercase tracking-wider text-neutral-300">Cut Preference:</span>
          {['All', 'Boneless', 'With Bone'].map((type) => (
            <button
              key={type}
              onClick={() => setBoneFilter(type as any)}
              className={`px-3 py-1.5 rounded-xl border font-semibold transition cursor-pointer ${
                boneFilter === type
                  ? 'bg-[#0F7B3A] border-emerald-500 text-white'
                  : 'bg-black/60 border-emerald-900 text-neutral-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-emerald-400" />
          <span className="font-bold uppercase tracking-wider text-neutral-300">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-black border border-emerald-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-[#0B1A10] border border-emerald-800/80 rounded-3xl text-neutral-400 space-y-2">
          <h3 className="text-lg font-bold text-white">No cuts match your current filter</h3>
          <p className="text-xs">Try switching cut preferences or browsing all categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};
