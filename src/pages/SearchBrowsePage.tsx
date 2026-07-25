import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Grid,
  List as ListIcon,
  X,
  Sparkles,
  RefreshCw,
  ShoppingBag,
  Star,
  CheckCircle2,
  Flame,
  ArrowUpDown
} from 'lucide-react';
import { Product, ProductCategory, ProductWeightOption } from '../types';
import { ProductCard } from '../components/ProductCard';

interface SearchBrowsePageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
  onNavigate: (path: string) => void;
  initialCategory?: string;
  initialSearchQuery?: string;
}

export const SearchBrowsePage: React.FC<SearchBrowsePageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onNavigate,
  initialCategory = 'all',
  initialSearchQuery = ''
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBoneType, setSelectedBoneType] = useState<string>('all');
  const [selectedFreshness, setSelectedFreshness] = useState<string>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Recent & Trending Queries
  const recentSearches = ['Chicken Breast Boneless', 'Atlantic Salmon Steak', 'Organic Eggs 6 Pack', 'Goat Mutton Curry Cut'];
  const trendingSearches = ['🔥 Boneless Chicken', '🦐 Tiger Prawns', '🥚 Brown Country Eggs', '🥩 Lamb Chop'];

  const categories = [
    { id: 'all', name: 'All Fresh Protein' },
    { id: 'chicken', name: 'Fresh Chicken' },
    { id: 'mutton', name: 'Goat Mutton' },
    { id: 'fish', name: 'Fish & Seafood' },
    { id: 'dry-fish', name: 'Sun-Dried Fish' },
    { id: 'eggs', name: 'Farm Eggs' },
    { id: 'ready-to-cook', name: 'Ready-to-Cook' },
    { id: 'combo-packs', name: 'Combo Packs' }
  ];

  const handleSimulateReload = () => {
    setIsLoading(true);
    setHasError(false);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;

      // Text query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesCat = p.category.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        if (!matchesName && !matchesCat && !matchesDesc) return false;
      }

      // Bone type
      if (selectedBoneType !== 'all' && p.boneType !== selectedBoneType) return false;

      // Freshness
      if (selectedFreshness !== 'all' && p.freshnessGrade !== selectedFreshness) return false;

      // Rating
      if (minRating > 0 && p.rating < minRating) return false;

      // Price limit
      if (p.basePrice > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.basePrice - b.basePrice;
      if (sortBy === 'price-high') return b.basePrice - a.basePrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, selectedCategory, searchQuery, selectedBoneType, selectedFreshness, minRating, maxPrice, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBoneType('all');
    setSelectedFreshness('all');
    setMinRating(0);
    setMaxPrice(1500);
    setSortBy('featured');
  };

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedBoneType !== 'all' ? 1 : 0) +
    (selectedFreshness !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (maxPrice < 1500 ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Title & Live Counter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-emerald-900/60">
        <div>
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> SMART PRODUCT DISCOVERY
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight mt-1">
            Browse Pure Fresh Protein Catalog
          </h1>
          <p className="text-xs text-neutral-300 mt-1">
            Showing {filteredProducts.length} verified 0-4°C fresh cuts available for 30-min express dispatch.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulateReload}
            className="p-2.5 rounded-xl bg-[#0B1A10] border border-emerald-800 text-neutral-300 hover:text-white transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title="Refresh Inventory"
          >
            <RefreshCw className={`w-4 h-4 text-emerald-400 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          {/* Grid / List toggle */}
          <div className="bg-[#0B1A10] border border-emerald-800 rounded-xl p-1 flex items-center gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-[#0F7B3A] text-white' : 'text-neutral-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition ${
                viewMode === 'list' ? 'bg-[#0F7B3A] text-white' : 'text-neutral-400 hover:text-white'
              }`}
              title="List View"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Search Input & Type-Ahead */}
      <div className="space-y-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search chicken breast, mutton curry cut, wild prawns, salmon, organic eggs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B1A10] border-2 border-emerald-800 focus:border-emerald-500 rounded-2xl px-12 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none shadow-xl transition"
          />
          <Search className="w-5 h-5 text-emerald-400 absolute left-4 top-4" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 p-1 rounded-full text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-neutral-400 font-bold text-[11px] uppercase tracking-wider">Trending:</span>
          {trendingSearches.map((term) => (
            <button
              key={term}
              onClick={() => setSearchQuery(term.replace('🔥 ', '').replace('🦐 ', '').replace('🥚 ', '').replace('🥩 ', ''))}
              className="bg-[#0B1A10] hover:bg-emerald-950 border border-emerald-900/80 hover:border-emerald-600 px-3 py-1 rounded-full text-neutral-300 font-medium transition cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="bg-[#0F2216] border border-emerald-800/80 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-emerald-400">Active Filters ({activeFilterCount}):</span>
            {selectedCategory !== 'all' && (
              <span className="bg-emerald-900 text-white px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                Category: {selectedCategory} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('all')} />
              </span>
            )}
            {selectedBoneType !== 'all' && (
              <span className="bg-emerald-900 text-white px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                Cut: {selectedBoneType} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedBoneType('all')} />
              </span>
            )}
            {selectedFreshness !== 'all' && (
              <span className="bg-emerald-900 text-white px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                {selectedFreshness} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedFreshness('all')} />
              </span>
            )}
            {minRating > 0 && (
              <span className="bg-emerald-900 text-white px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                ★ {minRating}+ Stars <X className="w-3 h-3 cursor-pointer" onClick={() => setMinRating(0)} />
              </span>
            )}
            {maxPrice < 1500 && (
              <span className="bg-emerald-900 text-white px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                Under ₹{maxPrice} <X className="w-3 h-3 cursor-pointer" onClick={() => setMaxPrice(1500)} />
              </span>
            )}
          </div>

          <button
            onClick={clearAllFilters}
            className="text-xs text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Content Layout: Left Sidebar Filters + Right Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Desktop Filters Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-6 sticky top-24 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-emerald-900">
            <h3 className="font-black text-white text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-emerald-400" /> Filter Cuts
            </h3>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
              Live DB
            </span>
          </div>

          {/* Categories Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">Category</label>
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat.id
                      ? 'bg-[#0F7B3A] text-white shadow'
                      : 'text-neutral-300 hover:bg-emerald-950 hover:text-white'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2 pt-4 border-t border-emerald-900">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-neutral-300 uppercase tracking-wider">Max Price</label>
              <span className="text-emerald-400 font-black">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min={100}
              max={1500}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-500">
              <span>₹100</span>
              <span>₹1500</span>
            </div>
          </div>

          {/* Bone & Cut Type */}
          <div className="space-y-2 pt-4 border-t border-emerald-900">
            <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">Bone & Prep Cut</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['all', 'Boneless', 'With Bone', 'Cleaned & Gutted'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedBoneType(type)}
                  className={`p-2 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                    selectedBoneType === type
                      ? 'bg-emerald-900 border-emerald-400 text-white'
                      : 'bg-black/40 border-emerald-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  {type === 'all' ? 'All Cuts' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Freshness Grade */}
          <div className="space-y-2 pt-4 border-t border-emerald-900">
            <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">Quality Grade</label>
            <div className="space-y-1.5 text-xs">
              {['all', '100% Antibiotic-Free', 'Fresh Water Catch', 'Deep Sea Fresh'].map((grade) => (
                <button
                  key={grade}
                  onClick={() => setSelectedFreshness(grade)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
                    selectedFreshness === grade
                      ? 'bg-emerald-900 border-emerald-400 text-white'
                      : 'bg-black/40 border-emerald-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  {grade === 'all' ? 'All Quality Standards' : grade}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2 pt-4 border-t border-emerald-900">
            <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">Minimum Rating</label>
            <div className="flex items-center gap-2">
              {[0, 4.0, 4.5, 4.8].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRating(star)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                    minRating === star
                      ? 'bg-amber-500 border-amber-400 text-black'
                      : 'bg-black/40 border-emerald-900 text-neutral-300'
                  }`}
                >
                  {star === 0 ? 'Any' : `${star}★`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Product Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* Top Sort Selector */}
          <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-neutral-300 font-semibold">
              Found <strong className="text-white font-black">{filteredProducts.length}</strong> items matching your criteria
            </div>

            <div className="flex items-center gap-2 text-xs">
              <ArrowUpDown className="w-4 h-4 text-emerald-400" />
              <span className="text-neutral-400 font-bold">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-black border border-emerald-800 text-white rounded-xl px-3 py-1.5 focus:outline-none font-bold text-xs cursor-pointer"
              >
                <option value="featured">Featured Fresh Cuts</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* 5 STATES HANDLING */}
          {/* STATE 1: LOADING SKELETON */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-[#0B1A10] border border-emerald-900/60 rounded-3xl p-4 space-y-4 animate-pulse">
                  <div className="w-full h-48 bg-emerald-950/60 rounded-2xl" />
                  <div className="h-4 bg-emerald-950/80 rounded w-3/4" />
                  <div className="h-3 bg-emerald-950/60 rounded w-1/2" />
                  <div className="h-10 bg-emerald-900/40 rounded-2xl mt-4" />
                </div>
              ))}
            </div>
          ) : hasError ? (
            /* STATE 2: ERROR STATE + RETRY */
            <div className="bg-red-950/40 border border-red-800 rounded-3xl p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-900/60 flex items-center justify-center mx-auto text-red-400">
                <X className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Failed to sync fresh catalog</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto">
                Unable to retrieve the latest temperature-monitored darkstore inventory. Please retry.
              </p>
              <button
                onClick={handleSimulateReload}
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
              >
                Retry Loading
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            /* STATE 3: EMPTY STATE */
            <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-12 text-center space-y-4">
              <ShoppingBag className="w-16 h-16 mx-auto text-emerald-800" />
              <h3 className="text-xl font-black text-white">No Fresh Cuts Match Your Search</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto">
                We couldn't find any protein products matching your selected filters. Try broadening your criteria or reset filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* STATE 4 & 5: POPULATED & REALTIME UPDATING */
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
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
        </main>
      </div>
    </div>
  );
};
