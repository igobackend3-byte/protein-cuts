import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Clock,
  MapPin,
  Sparkles,
  ArrowLeft,
  Wallet,
  Utensils,
  ChefHat,
  ExternalLink,
  Store,
  CheckCircle2,
  Flame,
  Soup
} from 'lucide-react';
import { CartItem, Product, ProductWeightOption, CookingType, RequiredIngredient } from '../types';
import { StoreService } from '../lib/storage';
import { COOKING_RECIPE_MAP } from '../data/cookingIngredientsData';
import { PartnerRedirectModal } from '../components/PartnerRedirectModal';

interface CartPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: ProductWeightOption, quantity: number) => void;
  onProceedToCheckout: () => void;
  onNavigate: (path: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onProceedToCheckout,
  onNavigate
}) => {
  const [cart, setCart] = useState<CartItem[]>(() => StoreService.getCart());
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedCouponName, setAppliedCouponName] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [useWallet, setUseWallet] = useState(false);
  const [deliverySlot, setDeliverySlot] = useState('30-Min Express');
  const [userProfile, setUserProfile] = useState(() => StoreService.getUserProfile());

  // Cooking Preference selection state
  const [activeGlobalCookingType, setActiveGlobalCookingType] = useState<CookingType>('Biryani');

  // Partner Redirect Modal state
  const [redirectModalOpen, setRedirectModalOpen] = useState(false);
  const [targetRedirectStore, setTargetRedirectStore] = useState<"Farmer's Factory" | 'iGO Mart'>("Farmer's Factory");
  const [activeIngredientsList, setActiveIngredientsList] = useState<RequiredIngredient[]>([]);

  useEffect(() => {
    const updateCart = () => {
      const currentCart = StoreService.getCart();
      setCart(currentCart);
      setUserProfile(StoreService.getUserProfile());

      // Default active cooking type from first cart item if exists
      if (currentCart.length > 0 && currentCart[0].cookingType) {
        setActiveGlobalCookingType(currentCart[0].cookingType);
      }
    };
    updateCart();
    window.addEventListener('protein_cuts_cart_updated', updateCart);
    window.addEventListener('protein_cuts_user_updated', updateCart);
    return () => {
      window.removeEventListener('protein_cuts_cart_updated', updateCart);
      window.removeEventListener('protein_cuts_user_updated', updateCart);
    };
  }, []);

  const updateQuantity = (index: number, newQty: number) => {
    const newCart = [...cart];
    if (newQty <= 0) {
      newCart.splice(index, 1);
    } else {
      newCart[index].quantity = newQty;
    }
    setCart(newCart);
    StoreService.saveCart(newCart);
  };

  const updateItemCookingType = (index: number, type: CookingType) => {
    const newCart = [...cart];
    newCart[index].cookingType = type;
    setCart(newCart);
    StoreService.saveCart(newCart);
    setActiveGlobalCookingType(type);
  };

  const handleClearCart = () => {
    setCart([]);
    StoreService.saveCart([]);
  };

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = (codeToApply || couponCode).trim().toUpperCase();
    if (!targetCode) return;

    const coupons = StoreService.getCoupons();
    const match = coupons.find((c) => c.code.toUpperCase() === targetCode);
    const subtotal = cart.reduce((acc, item) => acc + item.selectedWeight.price * item.quantity, 0);

    if (match) {
      if (subtotal < match.minOrderValue) {
        setCouponMessage(`Minimum order value ₹${match.minOrderValue} required for coupon ${match.code}.`);
        setAppliedDiscount(0);
        setAppliedCouponName(null);
      } else {
        const discount = match.discountType === 'flat' ? match.value : Math.round((subtotal * match.value) / 100);
        setAppliedDiscount(discount);
        setAppliedCouponName(match.code);
        setCouponMessage(`🎉 Coupon ${match.code} applied! Saved ₹${discount}`);
        setCouponCode(match.code);
      }
    } else {
      setCouponMessage('Invalid Coupon Code. Try "PROTEIN100" or "IGO20"');
      setAppliedDiscount(0);
      setAppliedCouponName(null);
    }
  };

  const openPartnerModal = (storeName: "Farmer's Factory" | 'iGO Mart', items: RequiredIngredient[]) => {
    setTargetRedirectStore(storeName);
    setActiveIngredientsList(items);
    setRedirectModalOpen(true);
  };

  // Cost calculations
  const subtotal = cart.reduce((acc, item) => acc + item.selectedWeight.price * item.quantity, 0);
  const totalOriginalPrice = cart.reduce(
    (acc, item) => acc + (item.selectedWeight.originalPrice || item.selectedWeight.price * 1.2) * item.quantity,
    0
  );
  const catalogSavings = Math.max(0, Math.round(totalOriginalPrice - subtotal));

  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 39;
  const walletDiscount = useWallet ? Math.min(subtotal, userProfile.iGOWalletBalance || 250) : 0;
  const grandTotal = Math.max(0, subtotal - appliedDiscount - walletDiscount + deliveryFee);
  const totalSavings = catalogSavings + appliedDiscount + walletDiscount + (deliveryFee === 0 && subtotal > 0 ? 39 : 0);
  const freeDeliveryDeficit = 499 - subtotal;

  const availableCoupons = StoreService.getCoupons();
  const recommendedCuts = products.filter((p) => !cart.some((ci) => ci.product.id === p.id)).slice(0, 4);

  const activeRecipe = COOKING_RECIPE_MAP[activeGlobalCookingType] || COOKING_RECIPE_MAP['Biryani'];

  const cookingOptions: { type: CookingType; icon: React.ReactNode; label: string }[] = [
    { type: 'Biryani', icon: <Flame className="w-4 h-4 text-emerald-400" />, label: 'Biryani (Dum / Hyd)' },
    { type: 'Curry / Gravy', icon: <Soup className="w-4 h-4 text-emerald-400" />, label: 'Curry / Gravy' },
    { type: 'Fry / Roast', icon: <Utensils className="w-4 h-4 text-emerald-400" />, label: 'Dry Fry / Sukka' },
    { type: 'Kebab / Tandoori', icon: <ChefHat className="w-4 h-4 text-emerald-400" />, label: 'Kebab / Tikka' },
    { type: 'Soup / Broth', icon: <Soup className="w-4 h-4 text-emerald-400" />, label: 'Healthy Soup' },
    { type: 'Salad / Meal Prep', icon: <Utensils className="w-4 h-4 text-emerald-400" />, label: 'Meal Prep' }
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Top Header Breadcrumb */}
      <div className="bg-[#0B1A10] border-b border-emerald-900 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => onNavigate('/search')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 mb-2 cursor-pointer transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <ShoppingBag className="w-7 h-7 text-[#0F7B3A]" />
              Your Express Cold-Chain Cart
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              0-4°C Vacuum-Chilled Packing • Antibiotic-Free Fresh Protein • 30-Min Express Dispatch
            </p>
          </div>

          <div className="flex items-center gap-3">
            {cart.length > 0 && (
              <button
                onClick={handleClearCart}
                className="text-xs font-bold text-red-400 hover:text-red-300 bg-red-950/40 border border-red-900/60 px-3.5 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer transition"
              >
                <Trash2 className="w-4 h-4" /> Clear Cart
              </button>
            )}
            <button
              onClick={() => onNavigate('/account')}
              className="text-xs font-bold text-white bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer transition"
            >
              <MapPin className="w-4 h-4 text-emerald-400" /> Deliver to: Indiranagar 560038
            </button>
          </div>
        </div>
      </div>

      {/* Main Cart Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {cart.length === 0 ? (
          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-12 text-center max-w-2xl mx-auto space-y-6 shadow-2xl my-12">
            <div className="w-24 h-24 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center mx-auto text-emerald-400 shadow-inner">
              <ShoppingBag className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Your Cart is Currently Empty</h2>
              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                Explore farm-fresh, 100% antibiotic-free chicken cuts, tender mutton, wild-caught seafood, and fresh farm eggs.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('/category/chicken')}
                className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-950 cursor-pointer"
              >
                Shop Fresh Chicken
              </button>
              <button
                onClick={() => onNavigate('/offers')}
                className="bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 font-bold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider transition cursor-pointer"
              >
                View Hot Offers
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Cart Items List & Cooking Options */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Express Delivery Progress */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-4 text-xs shadow-md">
                {freeDeliveryDeficit > 0 ? (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-neutral-300 font-semibold">
                      <span>
                        Add <strong className="text-emerald-400 font-black">₹{freeDeliveryDeficit}</strong> more to get FREE Express Delivery!
                      </span>
                      <span className="text-emerald-400 font-bold">₹{subtotal} / ₹499</span>
                    </div>
                    <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-emerald-950">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-[#0F7B3A] transition-all duration-300"
                        style={{ width: `${Math.min(100, (subtotal / 499) * 100)}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>🎉 You unlocked FREE 30-Min Express Cold-Chain Delivery!</span>
                  </div>
                )}
              </div>

              {/* Delivery Slot Selection */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
                  <div className="flex items-center gap-2 font-bold text-white text-sm">
                    <Clock className="w-4 h-4 text-emerald-400" /> Select Delivery Time Slot
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
                    Cold Chain Guaranteed
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { slot: '30-Min Express', label: '⚡ 30-Min Express', sub: 'Instant Dispatch' },
                    { slot: 'Morning', label: '🌅 07:00 - 09:00 AM', sub: 'Early Morning' },
                    { slot: 'Afternoon', label: '☀️ 12:00 - 02:00 PM', sub: 'Midday Slot' },
                    { slot: 'Evening', label: '🌙 05:00 - 07:00 PM', sub: 'Evening Slot' }
                  ].map((s) => (
                    <button
                      key={s.slot}
                      onClick={() => setDeliverySlot(s.slot)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                        deliverySlot === s.slot
                          ? 'bg-[#0F7B3A] border-emerald-400 text-white shadow-lg'
                          : 'bg-black/60 border-emerald-900 text-neutral-300 hover:border-emerald-700'
                      }`}
                    >
                      <div className="text-xs font-bold">{s.label}</div>
                      <div className="text-[10px] text-emerald-200/80 mt-0.5">{s.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cart Items List */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-emerald-900 bg-black/40 flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm">Itemized Cart ({cart.reduce((a, b) => a + b.quantity, 0)} Items)</h3>
                  <span className="text-xs text-neutral-400">0-4°C Chilled Sealed</span>
                </div>

                <div className="divide-y divide-emerald-900/60 p-4 space-y-6">
                  {cart.map((item, idx) => {
                    const originalUnit = item.selectedWeight.originalPrice || Math.round(item.selectedWeight.price * 1.2);
                    const itemSavings = (originalUnit - item.selectedWeight.price) * item.quantity;
                    const itemCookingType = item.cookingType || activeGlobalCookingType;

                    return (
                      <div
                        key={`${item.product.id}-${item.selectedWeight.label}`}
                        className="pt-4 first:pt-0 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-4 flex-1">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-emerald-900"
                            />
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-900">
                                {item.product.category} • {item.product.boneType}
                              </span>
                              <h4 className="font-bold text-white text-sm">{item.product.name}</h4>
                              <p className="text-xs text-neutral-300">
                                Pack Option: <strong className="text-white">{item.selectedWeight.label}</strong> ({item.selectedWeight.servings || '2-3 Persons'})
                              </p>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-black text-emerald-400">₹{item.selectedWeight.price}</span>
                                <span className="text-neutral-500 line-through">₹{originalUnit}</span>
                                {itemSavings > 0 && (
                                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/60 px-1.5 py-0.5 rounded">
                                    Save ₹{itemSavings}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Quantity Stepper & Price */}
                          <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 border-emerald-900/40 pt-2 sm:pt-0">
                            <div className="flex items-center gap-3 bg-black border border-emerald-900 rounded-xl p-1.5">
                              <button
                                onClick={() => updateQuantity(idx, item.quantity - 1)}
                                className="w-8 h-8 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-white flex items-center justify-center font-bold text-sm cursor-pointer transition"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-mono font-black text-white text-sm w-6 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(idx, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-white flex items-center justify-center font-bold text-sm cursor-pointer transition"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              <div className="text-sm font-black text-emerald-400">₹{item.selectedWeight.price * item.quantity}</div>
                              <button
                                onClick={() => updateQuantity(idx, 0)}
                                className="text-[10px] text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 justify-end mt-1 cursor-pointer transition"
                              >
                                <Trash2 className="w-3 h-3" /> Remove
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Cooking Style Selector per Cart Item */}
                        <div className="bg-black/60 border border-emerald-900/80 rounded-2xl p-3 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                              <ChefHat className="w-4 h-4 text-emerald-400" /> What type of cooking are you planning for this cut?
                            </div>
                            <span className="text-[10px] text-neutral-400">Selected: <strong className="text-emerald-400">{itemCookingType}</strong></span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {cookingOptions.map((opt) => (
                              <button
                                key={opt.type}
                                onClick={() => updateItemCookingType(idx, opt.type)}
                                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                                  itemCookingType === opt.type
                                    ? 'bg-[#0F7B3A] border-emerald-400 text-white shadow'
                                    : 'bg-emerald-950/40 border-emerald-900 text-neutral-300 hover:border-emerald-700'
                                }`}
                              >
                                {opt.icon}
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DYNAMIC RECIPE & INGREDIENT COMPANION SECTION */}
              <div className="bg-[#0B1A10] border-2 border-emerald-800 rounded-3xl p-6 space-y-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#0F7B3A] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-2xl shadow">
                  Recipe Companion Engine
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-900 pb-4">
                  <div>
                    <h3 className="text-xl font-black text-white flex items-center gap-2">
                      <ChefHat className="w-6 h-6 text-[#0F7B3A]" />
                      Essential Ingredients for {activeRecipe.dishName}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Based on your selected cooking preference (<strong className="text-emerald-400">{activeGlobalCookingType}</strong>). Est. Prep: {activeRecipe.cookingTime} • Serves: {activeRecipe.servingSize}
                    </p>
                  </div>

                  {/* Switch Cooking Style Quick Tabs */}
                  <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-2xl border border-emerald-900">
                    {(['Biryani', 'Curry / Gravy', 'Fry / Roast', 'Kebab / Tandoori'] as CookingType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setActiveGlobalCookingType(type);
                          if (cart.length > 0) {
                            updateItemCookingType(0, type);
                          }
                        }}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition cursor-pointer ${
                          activeGlobalCookingType === type
                            ? 'bg-[#0F7B3A] text-white shadow'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2 CATEGORIES: VEGETABLES (FARMER'S FACTORY) vs MASALAS (IGO MART) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category 1: Fresh Vegetables -> Farmer's Factory */}
                  <div className="bg-black/70 border border-emerald-900 rounded-2xl p-4 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2">
                        <div className="flex items-center gap-2 font-black text-white text-sm">
                          <span className="text-lg">🥦</span> Fresh Vegetables & Herbs
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
                          Farmer's Factory Partner
                        </span>
                      </div>

                      <div className="space-y-2">
                        {activeRecipe.vegetables.map((v) => (
                          <div
                            key={v.id}
                            className="bg-[#0B1A10] border border-emerald-900/80 p-2.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <img src={v.image} alt={v.name} className="w-9 h-9 rounded-lg object-cover border border-emerald-900" />
                              <div>
                                <div className="font-bold text-white">{v.name}</div>
                                <div className="text-[10px] text-neutral-400">{v.quantity}</div>
                              </div>
                            </div>
                            <div className="text-xs font-black text-emerald-400">₹{v.estimatedPrice}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => openPartnerModal("Farmer's Factory", activeRecipe.vegetables)}
                      className="w-full bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700 font-bold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-md mt-2"
                    >
                      <Store className="w-4 h-4 text-emerald-400" />
                      Order Vegetables on Farmer's Factory <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Category 2: Masalas & Spices -> iGO Mart */}
                  <div className="bg-black/70 border border-emerald-900 rounded-2xl p-4 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2">
                        <div className="flex items-center gap-2 font-black text-white text-sm">
                          <span className="text-lg">🌶️</span> Masalas, Spices & Groceries
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
                          iGO Mart Partner
                        </span>
                      </div>

                      <div className="space-y-2">
                        {activeRecipe.masalasAndSpices.map((m) => (
                          <div
                            key={m.id}
                            className="bg-[#0B1A10] border border-emerald-900/80 p-2.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <img src={m.image} alt={m.name} className="w-9 h-9 rounded-lg object-cover border border-emerald-900" />
                              <div>
                                <div className="font-bold text-white">{m.name}</div>
                                <div className="text-[10px] text-neutral-400">{m.quantity}</div>
                              </div>
                            </div>
                            <div className="text-xs font-black text-emerald-400">₹{m.estimatedPrice}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => openPartnerModal('iGO Mart', activeRecipe.masalasAndSpices)}
                      className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-md mt-2"
                    >
                      <Store className="w-4 h-4" />
                      Order Spices & Groceries on iGO Mart <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Recommended Protein Add-ons */}
              {recommendedCuts.length > 0 && (
                <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white text-base flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-400" /> Frequently Bought Together
                      </h3>
                      <p className="text-xs text-neutral-400">Complete your kitchen order with fresh protein additions.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendedCuts.map((p) => (
                      <div key={p.id} className="bg-black/60 border border-emerald-900 rounded-2xl p-3 flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-white truncate">{p.name}</h4>
                          <div className="text-xs text-emerald-400 font-bold mt-0.5">₹{p.basePrice}</div>
                        </div>
                        <button
                          onClick={() => onAddToCart(p, p.weightOptions[0], 1)}
                          className="bg-emerald-900 hover:bg-[#0F7B3A] text-white font-bold px-3 py-1.5 rounded-xl text-xs cursor-pointer shrink-0 transition"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order Summary, Coupons & Checkout */}
            <div className="lg:col-span-4 space-y-6">
              {/* Coupon Section */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-5 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Tag className="w-4 h-4 text-emerald-400" /> Apply Promo Code / Coupon
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Code (e.g. PROTEIN100)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-black border border-emerald-800 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl focus:outline-none uppercase placeholder:normal-case placeholder:font-normal"
                  />
                  <button
                    onClick={() => handleApplyCoupon()}
                    className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl uppercase tracking-wider cursor-pointer transition"
                  >
                    Apply
                  </button>
                </div>

                {couponMessage && (
                  <div
                    className={`text-xs p-3 rounded-xl border font-semibold ${
                      appliedDiscount > 0
                        ? 'bg-emerald-950/80 border-emerald-600 text-emerald-300'
                        : 'bg-red-950/80 border-red-800 text-red-300'
                    }`}
                  >
                    {couponMessage}
                  </div>
                )}

                {/* Available Quick Coupons List */}
                <div className="space-y-2 pt-2 border-t border-emerald-900/60">
                  <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Available Coupons</span>
                  <div className="space-y-2">
                    {availableCoupons.map((c) => (
                      <div
                        key={c.code}
                        onClick={() => handleApplyCoupon(c.code)}
                        className={`p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition ${
                          appliedCouponName === c.code
                            ? 'bg-emerald-950 border-emerald-500 text-white'
                            : 'bg-black/40 border-emerald-900 text-neutral-300 hover:border-emerald-700'
                        }`}
                      >
                        <div>
                          <span className="font-bold text-emerald-400 uppercase">{c.code}</span>
                          <p className="text-[10px] text-neutral-400">{c.description}</p>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded">
                          {appliedCouponName === c.code ? 'Applied' : 'Tap to Apply'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Wallet Redemption */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Wallet className="w-4 h-4 text-emerald-400" /> Use iGO Wallet Credits
                  </div>
                  <span className="text-xs font-bold text-emerald-400">
                    Balance: ₹{userProfile.iGOWalletBalance || 250}
                  </span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={useWallet}
                    onChange={(e) => setUseWallet(e.target.checked)}
                    className="w-4 h-4 rounded border-emerald-800 text-[#0F7B3A] focus:ring-emerald-500 bg-black cursor-pointer"
                  />
                  <span className="text-xs text-neutral-300 font-medium">
                    Redeem up to ₹{userProfile.iGOWalletBalance || 250} on this order
                  </span>
                </label>
              </div>

              {/* Detailed Cost Breakdown Summary */}
              <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4 shadow-xl">
                <h3 className="font-bold text-white text-base border-b border-emerald-900 pb-3">Full Order Summary</h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between text-neutral-300">
                    <span>Items Total</span>
                    <span className="font-bold text-white">₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-neutral-300">
                    <span>0-4°C Vacuum Gel Pack Packing</span>
                    <span className="font-bold text-emerald-400 uppercase text-[10px]">FREE</span>
                  </div>

                  <div className="flex justify-between text-neutral-300">
                    <span>Express Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="font-bold text-emerald-400 uppercase text-[10px]">FREE</span>
                    ) : (
                      <span className="font-bold text-white">₹{deliveryFee}</span>
                    )}
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Promo Coupon ({appliedCouponName})</span>
                      <span>-₹{appliedDiscount}</span>
                    </div>
                  )}

                  {walletDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>iGO Wallet Points</span>
                      <span>-₹{walletDiscount}</span>
                    </div>
                  )}

                  {totalSavings > 0 && (
                    <div className="bg-emerald-950/80 border border-emerald-800/80 p-2.5 rounded-xl text-center text-xs font-bold text-emerald-300">
                      🎉 Total Savings on this order: ₹{totalSavings}
                    </div>
                  )}

                  <div className="border-t border-emerald-900 pt-3 flex justify-between items-baseline">
                    <div>
                      <div className="text-sm font-black text-white">Grand Payable Total</div>
                      <div className="text-[10px] text-neutral-400">Includes all applicable Taxes & GST</div>
                    </div>
                    <div className="text-2xl font-black text-emerald-400">₹{grandTotal}</div>
                  </div>
                </div>

                <button
                  onClick={onProceedToCheckout}
                  className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  Proceed to Express Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-[10px] text-neutral-400 text-center flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  100% Satisfaction Guarantee • Antibiotic-Free Fresh Protein
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Partner Redirect Modal for Farmer's Factory & iGO Mart */}
      <PartnerRedirectModal
        isOpen={redirectModalOpen}
        onClose={() => setRedirectModalOpen(false)}
        targetStore={targetRedirectStore}
        ingredients={activeIngredientsList}
        dishName={activeRecipe.dishName}
      />
    </div>
  );
};
