import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { LiveOrderTracking } from './components/LiveOrderTracking';
import { AISearchModal } from './components/AISearchModal';
import { VoiceSearchModal } from './components/VoiceSearchModal';
import { UserAuthModal } from './components/UserAuthModal';
import { IGOEcosystemModal } from './components/IGOEcosystemModal';
import { ProteinCalculatorModal } from './components/ProteinCalculatorModal';
import { NotificationCenterModal } from './components/NotificationCenterModal';

import { HomePage } from './pages/HomePage';
import { SearchBrowsePage } from './pages/SearchBrowsePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { OffersPage } from './pages/OffersPage';
import { SupportPage } from './pages/SupportPage';
import { CategoryPage } from './pages/CategoryPage';
import { SubscriptionsPage } from './pages/SubscriptionsPage';
import { RecipesPage } from './pages/RecipesPage';
import { AboutPage } from './pages/AboutPage';
import { FranchisePage } from './pages/FranchisePage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { UserAccountPage } from './pages/UserAccountPage';
import { CartPage } from './pages/CartPage';
import { AdminDashboard } from './pages/AdminDashboard';

import { Product, ProductWeightOption, ProductCategory, Order } from './types';
import { StoreService } from './lib/storage';
import { Language } from './lib/language';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [products, setProducts] = useState<Product[]>(() => StoreService.getProducts());
  const [lang, setLang] = useState<Language>('en');

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isEcosystemOpen, setIsEcosystemOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  // Sync Products from storage
  const refreshProducts = () => {
    setProducts(StoreService.getProducts());
  };

  useEffect(() => {
    const handleProductsUpdate = () => {
      setProducts(StoreService.getProducts());
    };

    window.addEventListener('protein_cuts_products_updated', handleProductsUpdate);

    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('protein_cuts_products_updated', handleProductsUpdate);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    setTrackingOrderId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, weight: ProductWeightOption, quantity: number) => {
    const cart = StoreService.getCart();
    const existingIdx = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedWeight.label === weight.label
    );

    if (existingIdx >= 0) {
      cart[existingIdx].quantity += quantity;
    } else {
      cart.push({
        product,
        selectedWeight: weight,
        quantity
      });
    }

    StoreService.saveCart(cart);
  };

  const handleOrderSuccess = (order: Order) => {
    setTrackingOrderId(order.id);
    navigate('/account');
  };

  // Route Renderer
  const renderMainContent = () => {
    if (currentPath === '/admin') {
      return (
        <AdminDashboard
          products={products}
          onNavigate={navigate}
          onRefreshProducts={refreshProducts}
        />
      );
    }

    if (trackingOrderId) {
      return (
        <LiveOrderTracking
          orderId={trackingOrderId}
          onBack={() => setTrackingOrderId(null)}
        />
      );
    }

    if (currentPath.startsWith('/product/')) {
      const prodId = currentPath.replace('/product/', '');
      const matched = products.find((p) => p.id === prodId) || products[0];
      return (
        <ProductDetailPage
          product={matched}
          allProducts={products}
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => navigate(`/product/${p.id}`)}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/category/')) {
      const cat = currentPath.replace('/category/', '') as ProductCategory;
      return (
        <SearchBrowsePage
          products={products}
          initialCategory={cat}
          onSelectProduct={(p) => navigate(`/product/${p.id}`)}
          onAddToCart={handleAddToCart}
          onNavigate={navigate}
        />
      );
    }

    switch (currentPath) {
      case '/search':
        return (
          <SearchBrowsePage
            products={products}
            onSelectProduct={(p) => navigate(`/product/${p.id}`)}
            onAddToCart={handleAddToCart}
            onNavigate={navigate}
          />
        );
      case '/offers':
        return (
          <OffersPage
            products={products}
            onSelectProduct={(p) => navigate(`/product/${p.id}`)}
            onAddToCart={handleAddToCart}
            onNavigate={navigate}
          />
        );
      case '/support':
        return <SupportPage onNavigate={navigate} />;
      case '/subscriptions':
        return <SubscriptionsPage />;
      case '/recipes':
        return <RecipesPage products={products} onAddToCart={handleAddToCart} />;
      case '/about':
        return <AboutPage />;
      case '/franchise':
        return <FranchisePage />;
      case '/careers':
        return <CareersPage />;
      case '/contact':
        return <ContactPage />;
      case '/policy':
        return <PolicyPage />;
      case '/account':
        return (
          <UserAccountPage
            onNavigate={navigate}
          />
        );
      case '/cart':
        return (
          <CartPage
            products={products}
            onSelectProduct={(p) => navigate(`/product/${p.id}`)}
            onAddToCart={handleAddToCart}
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
            onNavigate={navigate}
          />
        );
      case '/':
      default:
        return (
          <HomePage
            products={products}
            onSelectProduct={(p) => navigate(`/product/${p.id}`)}
            onAddToCart={handleAddToCart}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans text-white antialiased selection:bg-[#0F7B3A] selection:text-white flex flex-col justify-between">
      {/* Navbar */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAISearch={() => setIsAISearchOpen(true)}
        onOpenVoiceSearch={() => setIsVoiceSearchOpen(true)}
        onOpenEcosystem={() => setIsEcosystemOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onNavigate={navigate}
        currentPath={currentPath}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))}
      />

      {/* Main View Area */}
      <main className="flex-1">{renderMainContent()}</main>

      {/* Footer */}
      <Footer onNavigate={navigate} />

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        onNavigate={navigate}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />

      <AISearchModal
        isOpen={isAISearchOpen}
        onClose={() => setIsAISearchOpen(false)}
        onSelectProduct={(p) => navigate(`/product/${p.id}`)}
        products={products}
      />

      <VoiceSearchModal
        isOpen={isVoiceSearchOpen}
        onClose={() => setIsVoiceSearchOpen(false)}
        onSearchQuery={(q) => {
          const match = products.find((p) => p.name.toLowerCase().includes(q.toLowerCase())) || products[0];
          navigate(`/product/${match.id}`);
        }}
      />

      <UserAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onNavigate={navigate}
      />

      <IGOEcosystemModal
        isOpen={isEcosystemOpen}
        onClose={() => setIsEcosystemOpen(false)}
        onNavigate={navigate}
      />

      <ProteinCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        products={products}
        onSelectProduct={(p) => navigate(`/product/${p.id}`)}
      />

      <NotificationCenterModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
