
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Language } from '@/types';
import { translations } from '@/translations';

const ContactsPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-oswald font-bold uppercase mb-4">{t.contacts.title}</h1>
        <p className="text-gray-500 text-lg">{t.contacts.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <div className="w-12 h-12 bg-[#ffcc00] rounded-xl flex items-center justify-center mb-4">
                <MapPin size={24} className="text-black" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-widest">{t.contacts.address}</h3>
              <p className="text-gray-600 text-sm">м. Одеса, вул. Бугаївська, 41</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <div className="w-12 h-12 bg-[#ffcc00] rounded-xl flex items-center justify-center mb-4">
                <Phone size={24} className="text-black" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-widest">Телефон</h3>
              <p className="text-gray-600 text-sm">+38 (067) 486-21-17</p>
              <p className="text-gray-600 text-sm">+38 (067) 486-21-17</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <div className="w-12 h-12 bg-[#ffcc00] rounded-xl flex items-center justify-center mb-4">
                <Mail size={24} className="text-black" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-widest">Email</h3>
              <p className="text-gray-600 text-sm">sergeybardahl@gmail.com</p>
              <p className="text-gray-600 text-sm">dobroagip@ukr.net</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <div className="w-12 h-12 bg-[#ffcc00] rounded-xl flex items-center justify-center mb-4">
                <Clock size={24} className="text-black" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-widest">{t.contacts.work_hours}</h3>
              <p className="text-gray-600 text-sm">Пн-Пт: 09:00 - 18:00</p>
              <p className="text-gray-600 text-sm">Сб: 10:00 - 15:00</p>
            </div>
          </div>
          
          <div className="h-[400px] bg-gray-200 rounded-3xl overflow-hidden grayscale border">
            {/* Map Placeholder */}
            <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest bg-gray-100">
               Interactive Map Placeholder
            </div>
          </div>
        </div>

        <div>
          <div className="bg-black text-white p-10 rounded-3xl shadow-xl">
            <h2 className="text-3xl font-oswald font-bold uppercase mb-8">{t.contacts.form_title}</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500 text-green-500 p-6 rounded-xl animate-in fade-in zoom-in">
                {t.contacts.success_msg}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.contacts.form_name}</label>
                  <input required className="w-full p-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none text-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.contacts.form_email}</label>
                  <input type="email" className="w-full p-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none text-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.contacts.form_message}</label>
                  <textarea required className="w-full p-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-[#ffcc00] outline-none text-white h-32 resize-none" />
                </div>
                <button type="submit" className="w-full bg-[#ffcc00] text-black font-bold py-5 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2">
                  {t.contacts.form_submit} <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
