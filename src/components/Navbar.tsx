import React, { useState, useEffect } from 'react';
import {
  Search,
  Mic,
  ShoppingBag,
  Heart,
  User,
  MapPin,
  Sparkles,
  ShieldAlert,
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  Crown,
  Globe,
  Dumbbell,
  Layers,
  Bell,
  Sun,
  Moon,
  Tag,
  Headphones
} from 'lucide-react';
import { StoreService } from '../lib/storage';
import { SupabaseService } from '../lib/supabaseClient';
import { ThemeService, ThemeMode } from '../lib/theme';
import { Language, TRANSLATIONS } from '../lib/language';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAISearch: () => void;
  onOpenVoiceSearch: () => void;
  onOpenEcosystem?: () => void;
  onOpenCalculator?: () => void;
  onOpenNotifications?: () => void;
  onNavigate: (path: string) => void;
  currentPath: string;
  lang?: Language;
  onToggleLang?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCart,
  onOpenAuth,
  onOpenAISearch,
  onOpenVoiceSearch,
  onOpenEcosystem,
  onOpenCalculator,
  onOpenNotifications,
  onNavigate,
  currentPath,
  lang = 'en',
  onToggleLang
}) => {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [unreadNotifCount, setUnreadNotifCount] = useState(0);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => ThemeService.getTheme());
  const [selectedPincode, setSelectedPincode] = useState('560038 (Indiranagar)');
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [inputPincode, setInputPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(() => StoreService.getUserProfile());
  const [isLoggedIn, setIsLoggedIn] = useState(() => StoreService.isLoggedIn());

  const t = TRANSLATIONS[lang || 'en'] || TRANSLATIONS['en'];

  useEffect(() => {
    const updateCounts = () => {
      const cart = StoreService.getCart();
      const count = cart.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(count);

      const wishlist = StoreService.getWishlist();
      setWishlistCount(wishlist.length);

      const notifs = SupabaseService.getNotifications();
      const unread = notifs.filter((n) => !n.isRead).length;
      setUnreadNotifCount(unread);

      setUserProfile(StoreService.getUserProfile());
      setIsLoggedIn(StoreService.isLoggedIn());
    };

    updateCounts();
    window.addEventListener('protein_cuts_cart_updated', updateCounts);
    window.addEventListener('protein_cuts_wishlist_updated', updateCounts);
    window.addEventListener('protein_cuts_notifications_updated', updateCounts);
    window.addEventListener('protein_cuts_user_updated', updateCounts);

    return () => {
      window.removeEventListener('protein_cuts_cart_updated', updateCounts);
      window.removeEventListener('protein_cuts_wishlist_updated', updateCounts);
      window.removeEventListener('protein_cuts_notifications_updated', updateCounts);
      window.removeEventListener('protein_cuts_user_updated', updateCounts);
    };
  }, []);

  const toggleTheme = () => {
    const nextMode: ThemeMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(nextMode);
    ThemeService.setTheme(nextMode);
  };

  const handleVerifyPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPincode.trim().length === 6) {
      setSelectedPincode(`${inputPincode} (Express Available)`);
      setPincodeStatus('⚡ 30-Minute Express Cold Chain Delivery Active in your zone!');
      setTimeout(() => {
        setShowPincodeModal(false);
        setPincodeStatus(null);
      }, 1500);
    } else {
      setPincodeStatus('Please enter a valid 6-digit Pincode.');
    }
  };

  const navLinks = [
    { name: lang === 'ta' ? 'முகப்பு' : 'Home', path: '/' },
    { name: lang === 'ta' ? 'தேடல் & ஆய்வு' : 'Discover', path: '/search' },
    { name: lang === 'ta' ? 'சிக்கன்' : 'Chicken', path: '/category/chicken' },
    { name: lang === 'ta' ? 'மட்டன்' : 'Mutton', path: '/category/mutton' },
    { name: lang === 'ta' ? 'மீன் & சீஃபுட்' : 'Fish & Seafood', path: '/category/fish' },
    { name: lang === 'ta' ? 'கருவாடு' : 'Dry Fish', path: '/category/dry-fish' },
    { name: lang === 'ta' ? 'முட்டை' : 'Eggs', path: '/category/eggs' },
    { name: lang === 'ta' ? 'ரெடி-டு-குக்' : 'Ready-to-Cook', path: '/category/ready-to-cook' },
    { name: lang === 'ta' ? 'கம்போஸ்' : 'Combos', path: '/category/combo-packs' },
    { name: lang === 'ta' ? 'சந்தா' : 'Subscriptions', path: '/subscriptions' },
    { name: lang === 'ta' ? 'ஆஃபர்கள்' : 'Offers & Deals', path: '/offers' },
    { name: lang === 'ta' ? 'உதவி மையம்' : 'Support', path: '/support' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B1A10]/95 backdrop-blur-xl border-b border-emerald-900/60 text-white shadow-xl">
      {/* Top Banner Marquee */}
      <div className="bg-gradient-to-r from-[#0F7B3A] via-emerald-700 to-[#071F11] text-white text-xs py-1.5 px-4 font-medium flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap animate-pulse">
          <button
            onClick={onOpenEcosystem}
            className="bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-400/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3 h-3 text-emerald-300" /> {t.ecosystem}
          </button>
          <span className="text-[11px] tracking-wide">
            🌱 100% ANTIBIOTIC-FREE | COLD CHAIN 0-4°C | 30-MIN EXPRESS DELIVERIES
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[11px] text-emerald-100">
          <button
            onClick={onOpenCalculator}
            className="flex items-center gap-1 hover:text-white font-semibold transition cursor-pointer"
          >
            <Dumbbell className="w-3.5 h-3.5 text-emerald-300" /> {t.proteinCalc}
          </button>
          <span>|</span>
          <button onClick={() => onNavigate('/franchise')} className="hover:text-white transition cursor-pointer">
            💼 Franchise
          </button>
          <span>|</span>
          <a href="tel:1800-446-446" className="flex items-center gap-1 hover:text-white transition font-medium">
            <PhoneCall className="w-3 h-3 text-emerald-300" /> 1800-446-446
          </a>
          <span>|</span>
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1 bg-black/40 hover:bg-black/60 px-2 py-0.5 rounded text-xs font-bold text-emerald-200 transition cursor-pointer"
          >
            <Globe className="w-3 h-3 text-emerald-400" /> {lang === 'en' ? 'தமிழ் (TA)' : 'English (EN)'}
          </button>
          <span>|</span>
          <button
            onClick={() => onNavigate('/admin')}
            className="flex items-center gap-1 bg-emerald-800/80 hover:bg-emerald-700 px-2 py-0.5 rounded text-white font-semibold transition cursor-pointer"
          >
            <ShieldAlert className="w-3 h-3" /> {t.adminPortal}
          </button>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('/')}
            className="text-left flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0F7B3A] via-emerald-600 to-black p-0.5 shadow-lg shadow-emerald-950 group-hover:scale-105 transition duration-300">
              <div className="w-full h-full bg-[#08120B] rounded-[14px] flex items-center justify-center font-black text-emerald-400 text-xl tracking-tighter">
                PC
              </div>
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white flex items-center gap-1">
                iGO PROTEIN CUTS
                <span className="text-emerald-400 text-2xl font-black leading-none">.</span>
              </div>
              <div className="text-[10px] text-emerald-300/80 tracking-widest font-semibold uppercase flex items-center gap-1">
                FLAGSHIP OF <span className="text-emerald-400 font-extrabold">iGO GROUPS</span>
              </div>
            </div>
          </button>

          {/* Delivery Pincode Selector */}
          <button
            onClick={() => setShowPincodeModal(true)}
            className="hidden lg:flex items-center gap-2 bg-emerald-950/70 border border-emerald-800/80 hover:border-emerald-500/80 px-3.5 py-1.5 rounded-full text-xs text-neutral-200 transition cursor-pointer shadow-inner"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
            <div className="text-left">
              <div className="text-[10px] text-emerald-400/80 uppercase font-bold">{t.deliverTo}</div>
              <div className="font-bold text-white truncate max-w-[140px]">{selectedPincode}</div>
            </div>
            <ChevronDown className="w-3 h-3 text-neutral-400" />
          </button>
        </div>

        {/* AI & Voice Search Bar Trigger */}
        <div className="flex-1 max-w-md hidden sm:flex items-center gap-2">
          <div className="relative w-full">
            <button
              onClick={onOpenAISearch}
              className="w-full bg-emerald-950/80 border border-emerald-800/80 hover:border-emerald-600 px-4 py-2.5 rounded-full text-xs text-neutral-300 flex items-center justify-between shadow-inner transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-400" />
                <span className="truncate">{t.searchPlaceholder}</span>
              </div>
              <span className="flex items-center gap-1 text-[10px] bg-emerald-900 text-emerald-200 border border-emerald-600/50 px-2 py-0.5 rounded-full font-bold shrink-0">
                <Sparkles className="w-3 h-3 text-emerald-300" /> AI
              </span>
            </button>
          </div>
          <button
            onClick={onOpenVoiceSearch}
            className="p-2.5 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-200 hover:text-emerald-300 hover:border-emerald-500 transition cursor-pointer"
            title="Voice Search"
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 md:gap-3">
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-200 hover:text-amber-300 hover:border-emerald-600 transition cursor-pointer"
            title={`Switch Theme (${themeMode})`}
          >
            {themeMode === 'light' ? <Moon className="w-4 h-4 text-amber-300" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2.5 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-200 hover:text-white hover:border-emerald-600 transition cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-emerald-300" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                {unreadNotifCount}
              </span>
            )}
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => onNavigate('/account')}
            className="relative p-2.5 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-200 hover:text-white hover:border-emerald-600 transition cursor-pointer"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0F7B3A] text-[10px] font-bold text-white flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => onNavigate('/cart')}
            className="relative flex items-center gap-2 bg-[#0F7B3A] hover:bg-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-emerald-950 transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">{t.cart}</span>
            <span className="bg-black/40 px-2 py-0.5 rounded-full text-[11px]">{cartCount}</span>
          </button>

          {/* Account / Login / Profile */}
          <button
            onClick={() => {
              if (isLoggedIn) {
                onNavigate('/account');
              } else {
                onOpenAuth();
              }
            }}
            className="flex items-center gap-1.5 p-2.5 sm:px-3 sm:py-2 rounded-full bg-emerald-950 border border-emerald-800 text-neutral-200 hover:border-emerald-600 transition cursor-pointer text-xs font-medium"
            title={isLoggedIn ? 'Go to Profile' : 'Login'}
          >
            <User className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">
              {isLoggedIn ? (userProfile.name ? userProfile.name.split(' ')[0] : 'Profile') : t.account}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation Bar Category Links (Desktop) */}
      <nav className="hidden lg:block bg-[#07140B] border-t border-emerald-900/60 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-medium text-neutral-300 py-2.5 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => onNavigate(link.path)}
                className={`transition whitespace-nowrap py-1 border-b-2 font-semibold cursor-pointer ${
                  currentPath === link.path
                    ? 'border-emerald-400 text-white font-bold'
                    : 'border-transparent hover:text-white hover:border-emerald-500/50'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t.expressActive}</span>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07140B] border-b border-emerald-800 p-4 space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={onOpenAISearch}
              className="w-full bg-emerald-950 border border-emerald-800 px-4 py-2 rounded-lg text-xs text-neutral-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-400" />
                <span>AI Smart Search...</span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-emerald-900">
            <button
              onClick={onOpenEcosystem}
              className="text-xs text-emerald-400 font-bold flex items-center gap-1"
            >
              <Layers className="w-4 h-4" /> iGO Ecosystem Groups
            </button>
            <button
              onClick={onToggleLang}
              className="text-xs bg-emerald-900 text-white px-2 py-1 rounded font-bold"
            >
              {lang === 'en' ? 'தமிழ்' : 'English'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-lg text-left border ${
                  currentPath === link.path
                    ? 'bg-emerald-900/60 border-emerald-500 text-white font-bold'
                    : 'bg-emerald-950/60 border-emerald-900 text-neutral-300'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-neutral-400">
            <button
              onClick={() => {
                onNavigate('/admin');
                setMobileMenuOpen(false);
              }}
              className="text-emerald-400 font-bold flex items-center gap-1"
            >
              <ShieldAlert className="w-4 h-4" /> Admin Portal
            </button>
            <span>Customer Care: 1800-446-446</span>
          </div>
        </div>
      )}

      {/* Pincode Check Modal */}
      {showPincodeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1A10] border border-emerald-800 rounded-2xl max-w-md w-full p-6 text-white relative shadow-2xl">
            <button
              onClick={() => setShowPincodeModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2">
              <MapPin className="w-5 h-5" /> Select Delivery Location
            </div>
            <p className="text-xs text-neutral-300 mb-4">
              Enter your Pincode to check express 30-minute cold chain delivery coverage and live product availability in your neighborhood.
            </p>

            <form onSubmit={handleVerifyPincode} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Pincode</label>
                <input
                  type="text"
                  placeholder="e.g. 560038"
                  value={inputPincode}
                  onChange={(e) => setInputPincode(e.target.value)}
                  className="w-full bg-black border border-emerald-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  maxLength={6}
                />
              </div>

              {pincodeStatus && (
                <div
                  className={`text-xs p-3 rounded-xl border ${
                    pincodeStatus.includes('Active')
                      ? 'bg-emerald-950/80 border-emerald-600/80 text-emerald-300'
                      : 'bg-red-950/80 border-red-600/80 text-red-300'
                  }`}
                >
                  {pincodeStatus}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
              >
                Verify Delivery Slot
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
