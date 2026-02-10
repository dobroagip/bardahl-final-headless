import React, { useState, useMemo, useEffect } from 'react';
// Layout
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CallbackModal from '@/components/common/CallbackModal';
// Pages
import Home from '@/pages/Home';
import CartPage from '@/pages/CartPage';
import ContactsPage from '@/pages/ContactsPage';
import BlogPage from '@/pages/BlogPage';
import CheckoutPage from '@/pages/CheckoutPage';
import ShopPage from '@/pages/ShopPage';
import Technologies from '@/pages/Technologies';
import ContentPage from './pages/ContentPage';
// Features
import OilSelector from '@/features/shop/OilSelector';

// Types& Services
import { Product, ViewState, CartItem, Language } from '@/types';
import { translations } from '@/translations';
import { ChevronLeft } from 'lucide-react';
import { mapWooProduct } from '@/services/mapper';
import { testWooConnection, getWooCategories } from '@/services/apiTest';

const App: React.FC = () => {
  // --- States ---
  const [view, setView] = useState<ViewState>('HOME');
  const [legalSlug, setLegalSlug] = useState<string>('');
  const [currentPostSlug, setCurrentPostSlug] = useState<string>('');
  const [lang, setLang] = useState<Language>('uk');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [realCategories, setRealCategories] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [infoPageTab, setInfoPageTab] = useState<'shipping' | 'privacy' | 'terms'>('shipping');
  const t = translations[lang] || translations['uk'];

  // --- Data Loading ---
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [prodRes, catData] = await Promise.all([
          testWooConnection(),
          getWooCategories()
        ]);
        if (prodRes?.success) setProducts(prodRes.data.map(mapWooProduct));
        if (Array.isArray(catData)) setRealCategories(catData);
      } catch (err) {
        console.error("Critical Load Error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // --- Helpers ---
  const filteredProducts = useMemo(() => {
    return products.filter((p: Product) => {
      const searchTerm = searchQuery.toLowerCase().trim();
      const matchesSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm);
      if (!selectedCategory) return matchesSearch;

      const getAllChildIds = (parentId: number): number[] => {
        let ids = [parentId];
        realCategories.filter((c: any) => c.parent === parentId).forEach((c: any) => {
          ids = [...ids, ...getAllChildIds(c.id)];
        });
        return ids;
      };

      const allTargetIds = getAllChildIds(Number(selectedCategory.id));
      const matchesCategory = p.categories.some((cat: any) => allTargetIds.includes(Number(cat.id)));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, products, searchQuery, realCategories]);

  const cartCount = cart.reduce((acc: number, item: CartItem) => acc + item.quantity, 0);
  // --- Logic: Cart Operations ---
  const handleAddToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === p.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === p.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product: p, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const handleRemoveFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const handleOpenContent = (slug: string, isPost: boolean = false) => {
  if (isPost) {
    setCurrentPostSlug(slug);
    setView('BLOG_POST');
  } else {
    setLegalSlug(slug);
    setView('LEGAL');
  }
};
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header 
        currentView={view} onNavigate={setView} cartCount={cartCount} 
        lang={lang} onLangChange={setLang} onOpenCallback={() => setIsCallbackOpen(true)}
        searchQuery={searchQuery} onSearchChange={setSearchQuery}
      />

      <main className="grow">
        {isLoading ? (
          <div className="flex items-center justify-center py-40">
            <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
           {view === 'HOME' && (
  <Home 
    lang={lang} 
    categories={realCategories} 
    onNavigate={setView} 
    onSelectCategory={setSelectedCategory} 
    t={t}
    onOpenTech={() => setView('TECHNOLOGIES')} 
  />
)}

          {view === 'SHOP' && (
              <ShopPage 
                lang={lang}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                realCategories={realCategories}
                filteredProducts={filteredProducts}
                onAddToCart={handleAddToCart}
                onQuickView={(p) => { 
                  setSelectedCategory(p.categories[0]); 
                  setView('SHOP'); 
                }}
              />
            )}
            {view === 'TECHNOLOGIES' && (
              <Technologies onBack={() => setView('HOME')} />
            )}

            {view === 'CART' && (
              <CartPage 
                cart={cart} 
                onRemove={handleRemoveFromCart} 
                onUpdateQty={handleUpdateQty} 
                onNavigate={setView} 
                lang={lang} 
              />
            )}

          
            {view === 'CHECKOUT' && <CheckoutPage cart={cart} onNavigate={setView} lang={lang} />}
            {view === 'BLOG' && <BlogPage lang={lang} />}
            {view === 'CONTACTS' && <ContactsPage lang={lang} />}
            {view === 'OIL_SELECTOR' && <OilSelector lang={lang} />}
            {view === 'LEGAL' && (
              <div className="container mx-auto px-4 py-12">
                <button 
                  onClick={() => setView('HOME')} 
                  className="flex items-center gap-1 text-xs font-bold mb-6 text-slate-400 uppercase tracking-tighter hover:text-black transition-colors"
                >
                  <ChevronLeft size={14} /> {lang === 'uk' ? 'Назад' : 'Назад'}
                </button>
                <ContentPage slug={legalSlug} lang={lang} contentType="pages" />
              </div>
            )}

            {view === 'BLOG_POST' && (
              <div className="container mx-auto px-4 py-12">
                <button 
                  onClick={() => setView('HOME')} 
                  className="flex items-center gap-1 text-xs font-bold mb-6 text-slate-400 uppercase tracking-tighter hover:text-black transition-colors"
                >
                  <ChevronLeft size={14} /> {lang === 'uk' ? 'Назад' : 'Назад'}
                </button>
                <ContentPage slug={currentPostSlug} lang={lang} contentType="posts" />
              </div>
            )}

            {view === 'PAYMENT_SHIPPING' && (
              <div className="container mx-auto px-4 py-12">
                <button 
                  onClick={() => setView('HOME')} 
                  className="flex items-center gap-1 text-xs font-bold mb-6 text-slate-400 uppercase tracking-tighter hover:text-black transition-colors"
                >
                  <ChevronLeft size={14} /> {lang === 'uk' ? 'Назад' : 'Назад'}
                </button>
                <ContentPage slug="" lang={lang} contentType="pages" />
              </div>
            )}
          </>
        )}
      </main>

      {/* FOOTER */}
      <Footer 
        onNavigate={setView} 
        setInfoTab={setInfoPageTab} 
        lang={lang}
        onOpenContent={handleOpenContent}
      />

      {/* MODALS */}
      <CallbackModal 
        isOpen={isCallbackOpen} 
        onClose={() => setIsCallbackOpen(false)} 
        lang={lang} 
      />
    </div>
  );
};
      

export default App;