
export type Language = 'uk' | 'ru';

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  price: string;
  regular_price: string;
  description: string;
  short_description: string;
  categories: WCCategory[];
  images: WCProductImage[];
  stock_status: string;
  attributes: WCProductAttribute[];
  // Другие поля по необходимости
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
}

export interface WCProductImage {
  src: string;
  alt?: string;
}

export interface WCProductAttribute {
  name: string;
  options: string[];
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  regular_price?: number;
  description: string;
  short_description: string;
  categories: Category[];
  images: ProductImage[];
  stock_status: 'instock' | 'outofstock';
  attributes: ProductAttribute[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
  image?: { src: string };
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductAttribute {
  name: string;
  options: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export type ViewState = 'HOME' | 'SHOP' | 'PRODUCT' | 'CART' | 'CHECKOUT' | 'OIL_SELECTOR' | 'PAYMENT_SHIPPING' | 'LEGAL' | 'CONTACTS' | 'BLOG' | 'BLOG_POST' | 'TECHNOLOGIES';

// Декларации для переменных окружения Vite
declare global {
  interface ImportMetaEnv {
    readonly VITE_WC_URL: string;
    readonly VITE_WP_CK: string;
    readonly VITE_WP_CS: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
