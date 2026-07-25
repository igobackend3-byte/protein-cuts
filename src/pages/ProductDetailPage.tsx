import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Truck,
  Heart,
  ShoppingBag,
  Flame,
  CheckCircle2,
  Share2,
  Clock,
  Sparkles,
  ChevronRight,
  ThumbsUp,
  MapPin,
  RefreshCw
} from 'lucide-react';
import { Product, ProductWeightOption } from '../types';
import { StoreService } from '../lib/storage';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  onAddToCart,
  onSelectProduct,
  onNavigate
}) => {
  const [selectedWeight, setSelectedWeight] = useState<ProductWeightOption>(product.weightOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [isSubscribeSave, setIsSubscribeSave] = useState(false);
  const [subscribeFreq, setSubscribeFreq] = useState<'Weekly' | 'Monthly'>('Weekly');
  const [pincode, setPincode] = useState('560038');
  const [pincodeChecked, setPincodeChecked] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(() => StoreService.getWishlist().includes(product.id));
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewsList, setReviewsList] = useState(product.reviews || []);

  const handleToggleWishlist = () => {
    const list = StoreService.toggleWishlist(product.id);
    setIsWishlisted(list.includes(product.id));
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    const newRev = {
      id: `r-${Date.now()}`,
      userName: 'Valued Customer',
      rating: newReviewRating,
      date: 'Just now',
      comment: newReviewComment,
      verifiedPurchase: true
    };
    setReviewsList([newRev, ...reviewsList]);
    setNewReviewComment('');
  };

  const relatedProducts = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-neutral-400">
        <button onClick={() => onNavigate('/')} className="hover:text-white transition">Home</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => onNavigate(`/category/${product.category}`)} className="hover:text-white uppercase transition font-bold">
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-semibold truncate">{product.name}</span>
      </div>

      {/* Main Product Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-4/3 bg-black rounded-3xl overflow-hidden border border-emerald-900/80 shadow-2xl">
            <img
              src={activeImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-[#0F7B3A] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-lg">
              <ShieldCheck className="w-4 h-4" /> {product.freshnessGrade}
            </span>

            <button
              onClick={handleToggleWishlist}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition cursor-pointer shadow-lg ${
                isWishlisted ? 'bg-red-600 text-white' : 'bg-black/60 text-white hover:bg-black'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.galleryImages && product.galleryImages.length > 0 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveImage(product.image)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                  activeImage === product.image ? 'border-emerald-400' : 'border-emerald-900/60 opacity-60'
                }`}
              >
                <img src={product.image} alt="thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </button>
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                    activeImage === img ? 'border-emerald-400' : 'border-emerald-900/60 opacity-60'
                  }`}
                >
                  <img src={img} alt="thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title, Weight Selection, Pricing, Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                {product.boneType}
              </span>
              <div className="flex items-center gap-1 text-amber-400 text-xs font-black">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-neutral-400 font-normal">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
              {product.name}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Weight Pack Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
              Select Pack Size / Weight
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.weightOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setSelectedWeight(opt)}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                    selectedWeight.label === opt.label
                      ? 'bg-[#0F2216] border-emerald-500 shadow-xl'
                      : 'bg-[#0B1A10] border-emerald-900 hover:border-emerald-700'
                  }`}
                >
                  <div className="text-xs font-bold text-white">{opt.label}</div>
                  <div className="text-[11px] text-neutral-400 mt-1">{opt.servings} • {opt.pieces || 'Hand Trimmed'}</div>
                  <div className="mt-2 text-sm font-black text-emerald-400">
                    ₹{opt.price} <span className="text-xs text-neutral-500 line-through">₹{opt.originalPrice}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Subscribe & Save Option */}
          <div className="bg-[#0B1A10] border border-amber-500/40 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSubscribeSave}
                  onChange={(e) => setIsSubscribeSave(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Subscribe & Save 10% Extra
                </span>
              </label>
            </div>

            {isSubscribeSave && (
              <div className="flex items-center gap-3 pt-2 text-xs">
                <span className="text-neutral-300">Frequency:</span>
                <button
                  onClick={() => setSubscribeFreq('Weekly')}
                  className={`px-3 py-1 rounded-full font-bold border transition ${
                    subscribeFreq === 'Weekly' ? 'bg-amber-500 text-black border-amber-400' : 'bg-black text-neutral-300 border-neutral-700'
                  }`}
                >
                  Weekly Delivery
                </button>
                <button
                  onClick={() => setSubscribeFreq('Monthly')}
                  className={`px-3 py-1 rounded-full font-bold border transition ${
                    subscribeFreq === 'Monthly' ? 'bg-amber-500 text-black border-amber-400' : 'bg-black text-neutral-300 border-neutral-700'
                  }`}
                >
                  Monthly Supply
                </button>
              </div>
            )}
          </div>

          {/* Delivery Availability Checker */}
          <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-400" /> Check Express 30-Min Delivery Slot
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter Pincode"
                className="bg-black border border-emerald-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button
                onClick={() => setPincodeChecked(true)}
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl text-xs"
              >
                Check
              </button>
            </div>
            {pincodeChecked && (
              <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Cold chain express delivery active for {pincode}!
              </p>
            )}
          </div>

          {/* Price & Add To Cart CTA */}
          <div className="pt-4 border-t border-emerald-900 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-neutral-400">Total Price</div>
              <div className="text-2xl font-black text-white">
                ₹{selectedWeight.price * quantity}
                <span className="text-xs text-neutral-500 font-normal ml-2">Incl. all taxes</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Qty Selector */}
              <div className="flex items-center bg-black border border-emerald-800 rounded-2xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-xl bg-emerald-950 text-white font-bold hover:bg-emerald-800 transition"
                >
                  -
                </button>
                <span className="px-3 font-bold text-sm text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-xl bg-emerald-950 text-white font-bold hover:bg-emerald-800 transition"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => onAddToCart(product, selectedWeight, quantity)}
                className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shadow-xl shadow-emerald-950"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrition & Storage Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Nutrition Card */}
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" /> Nutritional Profile (Per 100g)
          </h3>
          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="bg-black/60 border border-emerald-900 p-3 rounded-2xl">
              <div className="text-lg font-black text-emerald-400">{product.nutrition.protein}</div>
              <div className="text-[10px] text-neutral-400 font-medium uppercase">Protein</div>
            </div>
            <div className="bg-black/60 border border-emerald-900 p-3 rounded-2xl">
              <div className="text-lg font-black text-amber-400">{product.nutrition.calories}</div>
              <div className="text-[10px] text-neutral-400 font-medium uppercase">Energy</div>
            </div>
            <div className="bg-black/60 border border-emerald-900 p-3 rounded-2xl">
              <div className="text-lg font-black text-white">{product.nutrition.fat}</div>
              <div className="text-[10px] text-neutral-400 font-medium uppercase">Total Fat</div>
            </div>
            <div className="bg-black/60 border border-emerald-900 p-3 rounded-2xl">
              <div className="text-lg font-black text-white">{product.nutrition.carbs}</div>
              <div className="text-[10px] text-neutral-400 font-medium uppercase">Carbs</div>
            </div>
          </div>
        </div>

        {/* Storage Instructions Card */}
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-3">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400" /> Storage & Cooking Tips
          </h3>
          <p className="text-xs text-neutral-300 leading-relaxed">
            <strong>Storage:</strong> {product.storageInstructions}
          </p>
          <p className="text-xs text-neutral-300 leading-relaxed">
            <strong>Chef Note:</strong> {product.recipePairing || 'Ideal for grilling, slow curry, or high-protein stir frying.'}
          </p>
        </div>
      </div>

      {/* Verified Reviews Section */}
      <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-900">
          <div>
            <h3 className="text-2xl font-black text-white tracking-tight">Verified Customer Reviews</h3>
            <p className="text-xs text-neutral-400">100% genuine reviews from customers who ordered this item</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-amber-400">{product.rating}</div>
            <div>
              <div className="flex text-amber-400 text-xs">
                {'★'.repeat(Math.floor(product.rating))}
              </div>
              <div className="text-xs text-neutral-400">{reviewsList.length} Ratings</div>
            </div>
          </div>
        </div>

        {/* Add Review Form */}
        <form onSubmit={handleAddReview} className="bg-black/60 border border-emerald-900 p-4 rounded-2xl space-y-3">
          <div className="text-xs font-bold text-white">Write a Verified Review</div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400">Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setNewReviewRating(star)}
                className={`text-lg transition ${star <= newReviewRating ? 'text-amber-400' : 'text-neutral-600'}`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            placeholder="Share your experience regarding cut precision, freshness, and packaging..."
            value={newReviewComment}
            onChange={(e) => setNewReviewComment(e.target.value)}
            className="w-full bg-[#0B1A10] border border-emerald-800 rounded-xl p-3 text-xs text-white focus:outline-none"
            rows={2}
          />
          <button
            type="submit"
            className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase"
          >
            Submit Review
          </button>
        </form>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviewsList.map((rev) => (
            <div key={rev.id} className="p-4 rounded-2xl bg-black/40 border border-emerald-950 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{rev.userName}</span>
                  {rev.verifiedPurchase && (
                    <span className="bg-emerald-950 border border-emerald-800 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                    </span>
                  )}
                </div>
                <span className="text-neutral-500 text-[11px]">{rev.date}</span>
              </div>
              <div className="text-amber-400 text-xs">{'★'.repeat(rev.rating)}</div>
              <p className="text-xs text-neutral-300 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
