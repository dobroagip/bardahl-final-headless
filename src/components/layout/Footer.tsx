import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { ViewState, Language } from '@/types';

interface FooterProps {
  onNavigate: (view: any) => void;
  setInfoTab: (tab: 'shipping' | 'privacy' | 'terms') => void;
  lang: string;
  onOpenContent: (slug: string, isPost?: boolean) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, setInfoTab, lang, onOpenContent }) => {
  const isUk = lang === 'uk';

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        {/* Центрируем содержимое на мобилках через text-center и items-center */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          
          {/* Колонка 1: Лого */}
          <div className="flex flex-col items-center md:items-start">
            <img 
              src="/logo.png" 
              className="h-10 w-auto mb-6 object-contain" 
              alt="Bardahl" 
            />
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {isUk 
                ? 'Офіційний дилер Bardahl в Україні. Високоякісні мастила та присадки для вашого авто.' 
                : 'Официальный дилер Bardahl в Украине. Высококачественные масла и присадки для вашего авто.'}
            </p>
          </div>

          {/* Колонка 2: Информация */}
          <div>
            <h4 className="text-yellow-400 font-bold text-xs uppercase mb-6 tracking-widest">
              {isUk ? 'Інформація' : 'Информация'}
            </h4>
            <ul className="space-y-4 text-sm text-slate-400 flex flex-col items-center md:items-start">
              <li>
                <button onClick={() => onNavigate('BLOG')} className="hover:text-white transition-colors">
                  {isUk ? 'Блог' : 'Блог'}
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('PAYMENT_SHIPPING'); setInfoTab('shipping'); }} className="hover:text-white transition-colors">
                  {isUk ? 'Доставка та оплата' : 'Доставка и оплата'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenContent('privacy-policy')}
                  className="hover:text-white transition-colors"
                >
                  {isUk ? 'Конфіденційність' : 'Конфиденциальность'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenContent('oferta')}
                  className="hover:text-white transition-colors"
                >
                  {isUk ? 'Публічна оферта' : 'Публичная оферта'}
                </button>
              </li>
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div>
            <h4 className="text-yellow-400 font-bold text-xs uppercase mb-6 tracking-widest">
              {isUk ? 'Контакти' : 'Контакты'}
            </h4>
            <ul className="space-y-4 text-sm text-slate-400 flex flex-col items-center md:items-start">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-yellow-400" />
                <span>{isUk ? 'м. Київ' : 'г. Киев'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-yellow-400" />
                <a href="tel:+380674862117" className="hover:text-white">+380 (67) 486-21-17</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-yellow-400" />
                <a href="mailto:info@bardahl.ua" className="hover:text-white">info@bardahl.ua</a>
              </li>
            </ul>
          </div>

          {/* Колонка 4: Соцсети */}
          <div>
            <h4 className="text-yellow-400 font-bold text-xs uppercase mb-6 tracking-widest">
              {isUk ? 'Ми у мережах' : 'Мы в сетях'}
            </h4>
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#" className="p-3 bg-slate-900 rounded-full hover:bg-yellow-400 hover:text-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-3 bg-slate-900 rounded-full hover:bg-yellow-400 hover:text-black transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-8 pt-4 text-center text-slate-500 text-[10px] uppercase tracking-widest">
          © {new Date().getFullYear()} Bardahl Ukraine. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;