import React from 'react';
import { Language } from '@/types';
import { translations } from '@/translations';
import { ExternalLink, Car, ShieldCheck, Gauge } from 'lucide-react';

const OilSelector: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];

  const selectorUrl = lang === 'uk'
    ? 'https://bardahloils.com/uk-ua/%D1%81%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D0%BE%D1%80-%D0%BE%D0%BB%D0%B8%D0%B2%D0%B8'
    : 'https://bardahloils.com/ru-ru/%D1%81%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D0%BE%D1%80-%D0%BC%D0%B0%D1%81%D0%BB%D0%B0';

  const steps = [
    {
      icon: <Car size={24} />,
      text: lang === 'uk' ? 'Оберіть марку та модель авто' : 'Выберите марку и модель авто'
    },
    {
      icon: <Gauge size={24} />,
      text: lang === 'uk' ? 'Вкажіть тип двигуна' : 'Укажите тип двигателя'
    },
    {
      icon: <ShieldCheck size={24} />,
      text: lang === 'uk' ? 'Отримайте точні допуски' : 'Получите точные допуски'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-16 text-center">
            
            {/* Иконка или Лого */}
            <div className="w-20 h-20 bg-yellow-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg text-black">
              <Car size={40} strokeWidth={2.5} />
            </div>

            <h1 className="text-3xl md:text-5xl font-oswald font-bold uppercase mb-6 text-black tracking-tight">
              {lang === 'uk' ? 'Офіційний підбір оливи' : 'Официальный подбор масла'}
            </h1>

            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              {lang === 'uk' 
                ? 'Для забезпечення 100% точності ми використовуємо оригінальну базу даних Bardahl. Натисніть кнопку нижче, щоб знайти ідеальні продукти для вашого авто.'
                : 'Для обеспечения 100% точности мы используем оригинальную базу данных Bardahl. Нажмите кнопку ниже, чтобы найти идеальные продукты для вашего авто.'}
            </p>

            {/* Шаги */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                  <div className="text-yellow-500 mb-3">{step.icon}</div>
                  <span className="text-sm font-bold uppercase text-gray-800 leading-tight">
                    {step.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Главная кнопка */}
            <a 
              href={selectorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-4 bg-black text-white px-12 py-6 rounded-2xl font-bold text-lg uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all transform hover:-translate-y-1 shadow-[0_20px_40px_rgba(0,0,0,0.2)] group"
            >
              {lang === 'uk' ? 'Відкрити селектор' : 'Открыть селектор'}
              <ExternalLink size={22} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <p className="mt-8 text-xs text-gray-400 uppercase tracking-widest">
              Powered by Bardahl International
            </p>
          </div>
          
          {/* Декоративная полоса внизу */}
          <div className="h-2 bg-yellow-400 w-full" />
        </div>
      </div>
    </div>
  );
};

export default OilSelector;