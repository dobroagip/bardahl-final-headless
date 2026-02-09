
import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100">
      <div className="relative pt-[100%] overflow-hidden bg-gray-50">
        <img 
          src={product.images[0].src} 
          alt={product.images[0].alt}
          className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />
        {product.regular_price && (
          <div className="absolute top-4 left-4 bg-[#e30613] text-white text-xs font-bold px-2 py-1 rounded">
            SALE
          </div>
        )}
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button 
            onClick={() => onQuickView(product)}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors"
          >
            <Eye size={20} />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col grow">
        <div className="text-xs text-gray-500 uppercase mb-1 font-semibold">
          {product.categories[0]?.name}
        </div>
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 hover:text-[#ffcc00] cursor-pointer" onClick={() => onQuickView(product)}>
          {product.name}
        </h3>
        
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-bold text-gray-900">{product.price} грн</span>
            {product.regular_price && (
              <span className="text-sm text-gray-400 line-through">{product.regular_price} грн</span>
            )}
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-black text-white font-bold py-3 rounded flex items-center justify-center gap-2 hover:bg-[#ffcc00] hover:text-black transition-all"
          >
            <ShoppingCart size={18} /> КУПИТИ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
