
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language } from '@/types'; // Импортируйте ваш тип языка
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onOpenTech: () => void;
  lang: Language; // Добавляем lang в интерфейс пропсов
}
  
const Hero: React.FC<HeroProps> = ({ onExplore, lang, onOpenTech }) => {
  return (
    <div className="relative h-[600px] flex items-center overflow-hidden bg-black">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://loremflickr.com/g/1920/1080/car,racing,engine,oil/all"
          alt="Bardahl Race Car" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h2 className="text-[#ffcc00] font-oswald text-xl md:text-2xl font-bold uppercase mb-4 tracking-wider">
            World Famous Lubricants Since 1939
          </h2>
          <h1 className="text-white font-oswald text-5xl md:text-7xl font-bold leading-tight mb-6">
           {lang === 'uk' ? (
              <>ПЕРЕМАГАЙ <br /> <span className="text-[#ffcc00]">ТЕХНОЛОГІЧНО</span></>
            ) : (
              <>ПОБЕЖДАЙ <br /> <span className="text-[#ffcc00]">ТЕХНОЛОГИЧНО</span></>
            )}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            {lang === 'uk' 
              ? 'Легендарні присадки та оливи з формулою Polar Plus та Fullerene C60. Зменшуй тертя, збільшуй потужність.'
              : 'Легендарные присадки и масла с формулой Polar Plus и Fullerene C60. Уменьшай трение, увеличивай мощность.'
            }
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onExplore}
              className="bg-[#ffcc00] text-black font-bold py-4 px-8 rounded flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all transform hover:-translate-y-1"
            >
             {lang === 'uk' ? 'До каталогу' : 'В каталог'} <ArrowRight size={20} />
            </button>
            <button onClick={onOpenTech}
            className="border-2 border-white text-white font-bold py-4 px-8 rounded hover:bg-white hover:text-black transition-all">
              
              {lang === 'uk' ? 'НАШІ ТЕХНОЛОГІЇ' : 'НАШИ ТЕХНОЛОГИИ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
