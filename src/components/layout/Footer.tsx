import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { ViewState, Language } from '@/types';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
  setInfoTab: (tab: 'shipping' | 'privacy' | 'terms') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, setInfoTab }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <img src="/logo.png" className="h-6 mb-6 brightness-0 invert" alt="Bardahl" />
          <p className="text-slate-500 text-xs leading-relaxed">
            Офіційний дилер Bardahl в Україні. Високоякісні мастила та присадки.
          </p>
        </div>
        <div>
          <h4 className="text-yellow-400 font-bold text-xs uppercase mb-6 tracking-widest">Інформація</h4>
          <ul className="space-y-3 text-xs text-slate-400">
            <li><button onClick={() => onNavigate('BLOG')} className="hover:text-white transition-all">Блог</button></li>
            <li><button onClick={() => { onNavigate('PAYMENT_SHIPPING'); setInfoTab('shipping'); }} className="hover:text-white transition-all">Доставка та оплата</button></li>
            <li><button onClick={() => { onNavigate('LEGAL'); setInfoTab('privacy'); }} className="hover:text-white transition-all">Конфіденційність</button></li>
            <li><button onClick={() => { onNavigate('LEGAL'); setInfoTab('terms'); }} className="hover:text-white transition-all">Публічна оферта</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-yellow-400 font-bold text-xs uppercase mb-6 tracking-widest">Контакти</h4>
          <div className="text-xs text-slate-400 space-y-3">
            <div className="flex gap-2"><MapPin size={14} /> м. Київ</div>
            <div className="flex gap-2"><Phone size={14} /> +38 (000) 000-00-00</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;