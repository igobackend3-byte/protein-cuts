import React, { useState } from 'react';
import { ShoppingBag, Star, Flame, RefreshCw, Check, Heart } from 'lucide-react';
import { Product, ProductWeightOption } from '../types';
import { StoreService } from '../lib/storage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedWeightIndex, setSelectedWeightIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(() => StoreService.getWishlist().includes(product.id));

  const currentWeight = product.weightOptions[selectedWeightIndex] || product.weightOptions[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, currentWeight, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    StoreService.toggleWishlist(product.id);
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group bg-[#08120B] border border-emerald-900/60 hover:border-emerald-500/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-emerald-950/50 transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-black">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Overlay Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08120B] via-transparent to-black/40" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center z-10">
          {product.discountPercentage > 0 && (
            <span className="bg-[#0F7B3A] text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
              {product.discountPercentage}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-500 text-black font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow flex items-center gap-1">
              <Flame className="w-3 h-3 fill-black" /> BEST SELLER
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-emerald-400 transition z-10"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-emerald-500 text-emerald-500' : ''}`} />
        </button>

        {/* Freshness Badge */}
        <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-neutral-300 font-medium border border-white/10 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {product.freshnessGrade}
        </div>

        {/* 360 / 3D Quick Indicator */}
        <div className="absolute bottom-2 right-3 flex items-center gap-1 text-[10px] text-white/80 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md">
          <RefreshCw className="w-3 h-3 text-emerald-400 animate-spin-slow" /> 360°
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
            <span className="uppercase tracking-wider text-[10px] font-bold text-emerald-400">
              {product.subcategory} • {product.boneType}
            </span>
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-neutral-500 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-neutral-300 line-clamp-2 mt-1 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Nutrition High Bar */}
        <div className="bg-emerald-950/60 border border-emerald-900/60 rounded-xl px-2.5 py-1.5 flex items-center justify-between text-[11px]">
          <span className="text-neutral-300">Protein: <strong className="text-emerald-400">{product.nutrition.protein}</strong></span>
          <span className="text-neutral-300">Prep: <strong className="text-white">{product.prepTimeMinutes} mins</strong></span>
        </div>

        {/* Weight Selector */}
        <div>
          <label className="block text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
            Select Portion Cut
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {product.weightOptions.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedWeightIndex(idx);
                }}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border text-center transition ${
                  selectedWeightIndex === idx
                    ? 'bg-emerald-950/90 border-emerald-500 text-white font-bold'
                    : 'bg-black/60 border-emerald-900/80 text-neutral-400 hover:text-white'
                }`}
              >
                {opt.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="pt-2 border-t border-emerald-900/60 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-black text-white">₹{currentWeight.price}</span>
              {currentWeight.originalPrice > currentWeight.price && (
                <span className="text-xs text-neutral-500 line-through">₹{currentWeight.originalPrice}</span>
              )}
            </div>
            <div className="text-[10px] text-neutral-400 font-medium">{currentWeight.servings}</div>
          </div>

          <button
            onClick={handleAdd}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-md ${
              added
                ? 'bg-emerald-500 text-white'
                : 'bg-[#0F7B3A] hover:bg-emerald-500 text-white shadow-emerald-950'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added!
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
