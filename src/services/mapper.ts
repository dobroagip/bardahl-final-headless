import { Product } from '../types';

export const mapWooProduct = (wooData: any): Product => {
  return {
    id: wooData.id,
    name: wooData.name,
    slug: wooData.slug || '', // Добавили slug
    price: wooData.price || "грн",
    description: wooData.description || "",
    short_description: wooData.short_description || "",
    
    // Добавили статус склада
    stock_status: wooData.stock_status || "instock", 
    
    // Добавили атрибуты (важно для масел: вязкость, объем и т.д.)
    attributes: wooData.attributes ? wooData.attributes.map((attr: any) => ({
      id: attr.id,
      name: attr.name,
      options: attr.options
    })) : [],

    // Обработка картинок
   images: wooData.images && wooData.images.length > 0 
      ? wooData.images.map((img: any) => ({ src: img.src, alt: img.alt || wooData.name }))
      : [{ src: 'https://placehold.co/400x400?text=No+Image', alt: 'No image' }],
    categories: wooData.categories ? wooData.categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug
    })) : []
  };
};