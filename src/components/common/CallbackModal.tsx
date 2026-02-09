import React, { useState, useEffect, useRef } from 'react';
import { X, Phone, CheckCircle, Loader2 } from 'lucide-react';
import { Language } from '@/types';
import { translations } from '@/translations';
import { sendCallbackNotification } from '@/services/telegram';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

const CallbackModal: React.FC<CallbackModalProps> = ({ isOpen, onClose, lang }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const nameInputRef = useRef<HTMLInputElement>(null);
  const t = translations[lang];

  const isPhoneValid = phone.length === 13;
  const isFormValid = isPhoneValid && name.trim().length >= 2;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (!value.startsWith('+380')) value = '+380';
    const digits = value.replace(/[^\d+]/g, '');
    if (digits.length <= 13) setPhone(digits);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSubmitting || !isFormValid) return;
    setIsSubmitting(true);

    const success = await sendCallbackNotification(name, `${phone}${email ? ` | Email: ${email}` : ''}`);

    if (success) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        setName('');
        setPhone('');
        setEmail('');
      }, 2500);
    } else {
      alert(lang === 'uk' ? 'Помилка відправки' : 'Ошибка отправки');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-auto">
      <div 
        className="absolute inset-0 bg-black bg-opacity-80 backdrop-blur-sm shadow-inner" 
        onClick={onClose}
      />
      
      <div 
        className="bg-white rounded-3xl w-full max-w-md relative z-50 shadow-2xl overflow-hidden pointer-events-auto"
        onClick={(e) => e.stopPropagation()} 
      >
        <button 
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 text-gray-400 hover:text-black p-2 bg-gray-50 rounded-full transition-all"
        >
          <X size={22} />
        </button>

        <div className="p-7 md:p-10">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-2">{t.callback.success}</h3>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-black shrink-0">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold uppercase leading-tight">
                  {t.callback.title}
                </h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="block">
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1.5 ml-1">
                    {t.callback.name}
                  </label>
                  <input 
                    ref={nameInputRef}
                    required 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-yellow-400 outline-none transition-all text-black font-medium relative z-50" 
                  />
                </div>

                <div className="block">
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1.5 ml-1">
                    {t.callback.phone}
                  </label>
                  <input 
                    required 
                    type="tel" 
                    value={phone}
                    onChange={handlePhoneChange}
                    onFocus={() => { if (!phone) setPhone('+380'); }}
                    className={`w-full p-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all text-black font-medium relative z-50 ${
                      phone.length > 4 && !isPhoneValid 
                        ? 'border-red-200 focus:border-red-300' 
                        : 'border-gray-100 focus:border-yellow-400'
                    }`} 
                    placeholder="+380 _________" 
                  />
                </div>

                <div className="block">
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1.5 ml-1">
                    Email {lang === 'uk' ? '(необов\'язково)' : '(необязательно)'}
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@mail.com"
                    className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-yellow-400 outline-none transition-all text-black font-medium relative z-50 placeholder:text-gray-300" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting || !isFormValid}
                  className="w-full bg-yellow-400 text-black font-bold py-4 rounded-2xl mt-4 hover:bg-black hover:text-white transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2 relative z-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <span className="uppercase tracking-wider">{t.callback.submit}</span>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CallbackModal;