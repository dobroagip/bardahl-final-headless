
import React from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { CartItem, Language } from '@/types';
import { translations } from '@/translations';

interface CartPageProps {
  cart: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
  onNavigate: (view: any) => void;
  lang: Language;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onRemove, onUpdateQty, onNavigate, lang }) => {
  const t = translations[lang];
  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border max-w-2xl mx-auto">
          <ShoppingBag size={80} className="mx-auto text-gray-100 mb-6" />
          <h1 className="text-3xl font-oswald font-bold mb-4 uppercase">{t.cart.empty}</h1>
          <button 
            onClick={() => onNavigate('SHOP')}
            className="bg-black text-white px-10 py-4 rounded-xl font-bold hover:bg-[#ffcc00] hover:text-black transition-all"
          >
            {t.cart.back_to_shop}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-oswald font-bold mb-10 uppercase">{t.cart.title}</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.product.id} className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-6 group">
              <div className="w-24 h-24 bg-gray-50 rounded-xl p-2 shrink-0">
                <img src={item.product.images[0].src} className="w-full h-full object-contain" alt={item.product.name} />
              </div>
              <div className="grow">
                <h3 className="font-bold text-lg mb-1">{item.product.name}</h3>
                <p className="text-[#ffcc00] font-bold">{item.product.price} грн</p>
              </div>
              
              <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden border">
                <button 
                  onClick={() => onUpdateQty(item.product.id, -1)}
                  className="p-2 hover:bg-gray-200 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-bold text-sm">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQty(item.product.id, 1)}
                  className="p-2 hover:bg-gray-200 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="text-right min-w-[100px]">
                <div className="font-bold text-xl">{item.product.price * item.quantity} грн</div>
                <button 
                  onClick={() => onRemove(item.product.id)}
                  className="text-gray-400 hover:text-red-500 mt-2 flex items-center gap-1 text-xs font-bold uppercase ml-auto"
                >
                  <Trash2 size={14} /> {t.cart.remove}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-black text-white p-8 rounded-3xl sticky top-32">
            <h3 className="text-xl font-oswald font-bold uppercase mb-6">{t.cart.summary}</h3>
            <div className="flex justify-between items-end mb-8 border-t border-gray-800 pt-6">
              <span className="text-gray-400 font-bold uppercase text-xs">Всего</span>
              <span className="text-4xl font-oswald font-bold text-[#ffcc00]">{total} грн</span>
            </div>
            
            <button 
              onClick={() => onNavigate('CHECKOUT')}
              className="w-full bg-[#ffcc00] text-black font-bold py-5 rounded-2xl hover:bg-white transition-all flex items-center justify-center gap-2"
            >
              {t.cart.btn_checkout} <ArrowRight size={20} />
            </button>
            
            <div className="mt-6 flex flex-col gap-3 text-xs text-gray-400 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                Доставка Новою Поштою по всій Україні
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                Безпечна оплата онлайн або при отриманні
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
