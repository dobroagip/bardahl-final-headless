import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, User, PhoneCall } from 'lucide-react';
import { ViewState, Language } from '@/types';
import { translations } from '@/translations';

interface HeaderProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  cartCount: number;
  lang: Language;
  onLangChange: (l: Language) => void;
  onOpenCallback: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentView, 
  onNavigate, 
  cartCount, 
  lang, 
  onLangChange, 
  onOpenCallback, 
  searchQuery, 
  onSearchChange 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[lang];

  // Ссылка на личный кабинет (WooCommerce)
  const accountUrl = "https://bardahloils.com/my-account/";

  const navLinks = [
    { name: t.nav.home, view: 'HOME' as ViewState },
    { name: t.nav.shop, view: 'SHOP' as ViewState },
    { name: t.nav.selector, view: 'OIL_SELECTOR' as ViewState },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-xs font-bold uppercase tracking-widest flex justify-between items-center">
        <div className="flex items-center gap-4">
          <a 
            href="tel:+380674862117" 
            className="flex items-center gap-1 hover:text-[#ffcc00] transition-colors"
          >
            <PhoneCall size={14} className="text-[#ffcc00]"/> 
            <span>+38 (067) 486-21-17</span>
          </a>
          <button 
            onClick={onOpenCallback}
            className="hidden sm:flex items-center gap-1 text-[#ffcc00] hover:text-white transition-colors ml-4 border-b border-dashed border-[#ffcc00]"
          >
            {t.callback.btn}
          </button>
        </div>
        <div className="hidden md:block">
          {t.common.free_shipping}
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onLangChange('uk')}
            className={`transition-colors ${lang === 'uk' ? 'text-[#ffcc00]' : 'text-gray-400'}`}
          >
            UA
          </button>
          <span className="text-gray-700">|</span>
          <button 
            onClick={() => onLangChange('ru')}
            className={`transition-colors ${lang === 'ru' ? 'text-[#ffcc00]' : 'text-gray-400'}`}
          >
            RU
          </button>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div 
          onClick={() => onNavigate('HOME')}
          className="cursor-pointer flex items-center gap-2"
        >
          <div className="bg-black p-2 rounded">
            <span className="text-[#ffcc00] font-oswald text-2xl font-bold italic tracking-tighter">BARDAHL</span>
          </div>
          <span className="hidden lg:block font-bold text-gray-800 text-sm">OFFICIAL SHOP</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => onNavigate(link.view)}
              className={`font-semibold transition-colors uppercase text-sm tracking-wide ${
                currentView === link.view ? 'text-[#ffcc00]' : 'text-gray-700 hover:text-[#ffcc00]'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4 lg:gap-6">
          {/* Desktop Search */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 border border-gray-200 focus-within:border-yellow-400 transition-all">
            <Search size={18} className="text-gray-500" />
            <input 
              type="text" 
              placeholder={lang === 'uk' ? "Пошук..." : "Поиск..."} 
              className="bg-transparent border-none outline-none ml-2 text-sm w-32 focus:w-48 transition-all"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentView !== 'SHOP' && e.target.value !== '') onNavigate('SHOP');
              }}
            />
          </div>
          
          {/* Кнопка входа (Аккаунт) */}
          <a 
            href={accountUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-[#ffcc00] transition-colors"
          >
            <User size={24} />
          </a>
          
          {/* Корзина */}
          <button 
            onClick={() => onNavigate('CART')}
            className="relative p-2 text-gray-700 hover:text-black transition-colors"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#e30613] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Бургер меню */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 absolute w-full shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            
            {/* Поиск в мобильном меню */}
            <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3 mb-2">
              <Search size={20} className="text-gray-500" />
              <input 
                type="text" 
                placeholder={lang === 'uk' ? "Пошук продукції..." : "Поиск продукции..."} 
                className="bg-transparent border-none outline-none ml-3 text-base w-full"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (currentView !== 'SHOP') onNavigate('SHOP');
                }}
              />
            </div>

            {/* Вход для мобильных */}
            <a
              href={accountUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-bold text-lg text-gray-800 border-b border-gray-50 pb-4"
            >
              <User size={24} className="text-[#ffcc00]" />
              {lang === 'uk' ? 'Увійти / Кабінет' : 'Войти / Кабинет'}
            </a>

            {/* Навигация мобильная */}
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  onNavigate(link.view);
                  setIsMenuOpen(false);
                }}
                className={`text-left font-bold text-lg border-b border-gray-50 pb-2 ${
                  currentView === link.view ? 'text-[#ffcc00]' : 'text-gray-800'
                }`}
              >
                {link.name}
              </button>
            ))}

            {/* Обратный звонок в меню */}
            <button
              onClick={() => {
                onOpenCallback();
                setIsMenuOpen(false);
              }}
              className="text-left font-bold text-lg text-[#ffcc00] uppercase pt-2"
            >
              {t.callback.btn}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;