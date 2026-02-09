import React from 'react';
import Hero from './Hero';
import { Language, Category } from '@/types';

interface HomeProps {
  lang: Language;
  categories: any[]; // Позже заменим на правильный тип
  onNavigate: (view: any) => void;
  onSelectCategory: (cat: any) => void;
  t: any;
  onOpenTech: () => void;
}

const Home: React.FC<HomeProps> = ({ lang, categories, onNavigate, onSelectCategory, t, onOpenTech }) => {
  return (
    <>
      <Hero lang={lang} onExplore={() => onNavigate('SHOP')} onOpenTech={onOpenTech} />
      <section className="py-12 container mx-auto px-4">
        <h2 className="text-2xl font-bold uppercase mb-8">{t.categories || 'Категорії'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {categories.filter((c: any) => c.parent === 0).map((cat: any) => (
            <div 
              key={cat.id} 
              onClick={() => { onSelectCategory(cat); onNavigate('SHOP'); }} 
              className="relative h-48 rounded-2xl overflow-hidden cursor-pointer bg-slate-900 group"
            >
              <img 
                src={cat.image?.src || '/logo.png'} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" 
                alt={cat.name} 
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/80"></div>
              <p className="absolute bottom-4 left-4 text-white font-bold text-sm uppercase">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;