import React from 'react';
import { ChevronLeft, ShieldCheck, Zap, Thermometer } from 'lucide-react';

const Technologies: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <button onClick={onBack} className="flex items-center gap-2 text-xs 
font-bold mb-8 uppercase tracking-tighter hover:text-yellow-500 
transition-colors">
        <ChevronLeft size={16} /> Назад
      </button>

      <h1 className="text-4xl font-oswald font-bold mb-12">ТЕХНОЛОГІЇ 
BARDAHL</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 
shadow-sm">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex 
items-center justify-center mb-6">
            <ShieldCheck className="text-black" />
          </div>
          <h3 className="text-2xl font-bold mb-4 uppercase">Polar 
Plus</h3>
          <p className="text-slate-600 leading-relaxed">
            Унікальна формула, що створює молекулярний захисний шар на 
металевих поверхнях двигуна, знижуючи тертя на 90%.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 
shadow-sm">
          <div className="w-12 h-12 bg-black rounded-full flex 
items-center justify-center mb-6">
            <Zap className="text-yellow-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4 uppercase">Fullerene 
C60</h3>
          <p className="text-slate-600 leading-relaxed">
            Молекули вуглецю, що діють як мікроскопічні підшипники між 
деталями, забезпечуючи захист навіть при екстремальних навантаженнях.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Technologies;
