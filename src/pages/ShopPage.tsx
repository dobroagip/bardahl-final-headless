import React from 'react';
import ProductCard from '@/features/shop/ProductCard';
import { Product, Language } from '@/types';

interface ShopPageProps {
  lang: Language;
  selectedCategory: any;
  setSelectedCategory: (cat: any) => void;
  realCategories: any[];
  filteredProducts: Product[];
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({
  lang, selectedCategory, setSelectedCategory, realCategories, filteredProducts, onAddToCart, onQuickView
}) => {
  
  const getExtraDescription = (category: any) => {
    if (!category) return "";
    return category.acf?.bottom_description || 
           category.meta_data?.find((m: any) => m.key === 'category_bottom_description')?.value || "";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Категории и подкатегории (твой код из App) */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setSelectedCategory(null)} 
          className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${!selectedCategory ? 'bg-yellow-400 border-yellow-400' : 'bg-white border-slate-200'}`}>
          {lang === 'uk' ? 'Всі товари' : 'Все товары'}
        </button>
        {realCategories.filter((c: any) => c.parent === 0).map((cat: any) => (
          <button key={cat.id} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${selectedCategory?.id === cat.id ? 'bg-yellow-400 border-yellow-400' : 'bg-white border-slate-200'}`}>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Сетка товаров */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onQuickView={onQuickView} />
        ))}
      </div>

      {getExtraDescription(selectedCategory) && (
        <div className="mt-20 pt-10 border-t border-slate-200 prose prose-slate max-w-none text-sm text-slate-500" 
             dangerouslySetInnerHTML={{ __html: getExtraDescription(selectedCategory) }} />
      )}
    </div>
  );
};

export default ShopPage;