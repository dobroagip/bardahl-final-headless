
import React, { useState } from 'react';
import { CreditCard, Truck, UserCheck, ShieldCheck, ChevronLeft, Building2 } from 'lucide-react';
import { CartItem, Language } from '@/types';
import { translations } from '@/translations';

interface CheckoutPageProps {
  cart: CartItem[];
  onNavigate: (view: any) => void;
  lang: Language;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onNavigate, lang }) => {
  const t = translations[lang];
  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    warehouse: '',
    payment: 'cod'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(lang === 'uk' ? 'Замовлення успішно прийнято! (Демо)' : 'Заказ успешно принят! (Демо)');
    onNavigate('HOME');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <button 
        onClick={() => onNavigate('CART')}
        className="mb-8 flex items-center gap-2 text-gray-500 hover:text-black font-bold uppercase text-xs"
      >
        <ChevronLeft size={16} /> {lang === 'uk' ? 'Повернутись до кошика' : 'Вернуться в корзину'}
      </button>

      <h1 className="text-4xl font-oswald font-bold mb-10 uppercase">{t.checkout.title}</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-10">
          {/* Contacts */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-gray-100"><UserCheck size={64}/></div>
            <h2 className="text-xl font-oswald font-bold uppercase mb-6 flex items-center gap-2">
              <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              {t.checkout.contact_info}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">{t.checkout.name}</label>
                <input required className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none" placeholder="Іванов Іван" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">{t.checkout.phone}</label>
                <input required type="tel" className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none" placeholder="+38 (0__) ___ __ __" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">{t.checkout.email}</label>
                <input type="email" className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none" placeholder="example@mail.com" />
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-gray-100"><Truck size={64}/></div>
            <h2 className="text-xl font-oswald font-bold uppercase mb-6 flex items-center gap-2">
              <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              {t.checkout.delivery}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
               <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">{t.checkout.city}</label>
                <input required className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none" placeholder="Київ" />
              </div>
               <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">{t.checkout.np_branch}</label>
                <input required className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none" placeholder="№ Відділення" />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-gray-100"><CreditCard size={64}/></div>
            <h2 className="text-xl font-oswald font-bold uppercase mb-6 flex items-center gap-2">
              <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
              {t.checkout.payment}
            </h2>
            <div className="space-y-4 relative z-10">
              <label className="flex items-center p-4 border rounded-2xl cursor-pointer hover:border-[#ffcc00] transition-colors has-checked:border-[#ffcc00] has-checked:bg-yellow-50">
                <input type="radio" name="payment" defaultChecked className="w-4 h-4 accent-black mr-4" />
                <div className="grow">
                  <div className="font-bold">{t.checkout.pay_on_receive}</div>
                  <div className="text-xs text-gray-500">{lang === 'uk' ? 'Додатково оплачується комісія НП' : 'Дополнительно оплачивается комиссия НП'}</div>
                </div>
              </label>
              <label className="flex items-center p-4 border rounded-2xl cursor-pointer hover:border-[#ffcc00] transition-colors has-checked:border-[#ffcc00] has-checked:bg-yellow-50">
                <input type="radio" name="payment" className="w-4 h-4 accent-black mr-4" />
                <div className="grow">
                  <div className="font-bold">{t.checkout.pay_card}</div>
                  <div className="text-xs text-gray-500">LiqPay</div>
                </div>
              </label>
              <label className="flex items-center p-4 border rounded-2xl cursor-pointer hover:border-[#ffcc00] transition-colors has-checked:border-[#ffcc00] has-checked:bg-yellow-50">
                <input type="radio" name="payment" className="w-4 h-4 accent-black mr-4" />
                <div className="grow flex items-center gap-3">
                  <div className="font-bold">{t.checkout.pay_invoice}</div>
                  <Building2 size={16} className="text-gray-400" />
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-gray-100 p-8 rounded-3xl sticky top-32">
            <h3 className="text-xl font-oswald font-bold uppercase mb-6">{t.checkout.summary}</h3>
            
            <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-white rounded-lg p-1 shrink-0">
                    <img src={item.product.images[0].src} className="w-full h-full object-contain" />
                  </div>
                  <div className="grow min-w-0">
                    <div className="font-bold text-sm truncate">{item.product.name}</div>
                    <div className="text-xs text-gray-500">{item.quantity} шт x {item.product.price} грн</div>
                  </div>
                  <div className="font-bold text-sm">{item.product.price * item.quantity} грн</div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{lang === 'uk' ? 'Товари:' : 'Товары:'}</span>
                <span className="font-bold">{total} грн</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{lang === 'uk' ? 'Доставка:' : 'Доставка:'}</span>
                <span className="text-green-600 font-bold">{lang === 'uk' ? 'За тарифами перевізника' : 'По тарифам перевозчика'}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200 mt-4">
                <span className="font-oswald text-lg font-bold uppercase tracking-wide">{lang === 'uk' ? 'До сплати:' : 'К оплате:'}</span>
                <span className="text-3xl font-oswald font-bold text-black">{total} грн</span>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-black text-[#ffcc00] font-bold py-5 rounded-2xl mt-8 hover:bg-[#ffcc00] hover:text-black transition-all shadow-xl shadow-black/10"
            >
              {t.checkout.place_order}
            </button>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              <ShieldCheck size={14} className="text-green-500" /> Secure Checkout | Bardahl Official
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
