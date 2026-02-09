
import React from 'react';
import { Product, Category } from './types';

export const COLORS = {
  YELLOW: '#ffcc00',
  BLACK: '#1a1a1a',
  RED: '#e30613',
};

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Моторні оливи', slug: 'motor-oils', count: 120, image: { src: 'https://picsum.photos/400/300?random=1' } },
  { id: 2, name: 'Присадки', slug: 'additives', count: 85, image: { src: 'https://picsum.photos/400/300?random=2' } },
  { id: 3, name: 'Трансмісійні оливи', slug: 'transmission', count: 45, image: { src: 'https://picsum.photos/400/300?random=3' } },
  { id: 4, name: 'Охолоджуючі рідини', slug: 'coolants', count: 30, image: { src: 'https://picsum.photos/400/300?random=4' } },
  { id: 5, name: 'Автокосметика', slug: 'car-care', count: 60, image: { src: 'https://picsum.photos/400/300?random=5' } },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'Bardahl XTEC 5W30 C3',
    slug: 'bardahl-xtec-5w30-c3',
    price: 1450,
    regular_price: 1600,
    description: 'Високотехнологічна синтетична моторна олива для сучасних бензинових та дизельних двигунів.',
    short_description: 'Синтетична олива Low SAPS.',
    categories: [CATEGORIES[0]],
    images: [{ src: 'https://picsum.photos/600/600?random=11', alt: 'XTEC 5W30' }],
    stock_status: 'instock',
    attributes: [{ name: 'Об\'єм', options: ['1L', '4L', '5L'] }]
  },
  {
    id: 102,
    name: 'Bardahl Turbo Protect',
    slug: 'bardahl-turbo-protect',
    price: 890,
    description: 'Унікальна присадка для захисту турбін та зменшення тертя двигуна.',
    short_description: 'Захист турбокомпресора.',
    categories: [CATEGORIES[1]],
    images: [{ src: 'https://picsum.photos/600/600?random=12', alt: 'Turbo Protect' }],
    stock_status: 'instock',
    attributes: []
  },
  {
    id: 103,
    name: 'Bardahl Full Metal',
    slug: 'bardahl-full-metal',
    price: 1100,
    description: 'Відновлювач зношених поверхонь двигуна з технологією Polar Plus.',
    short_description: 'Відновлення компресії.',
    categories: [CATEGORIES[1]],
    images: [{ src: 'https://picsum.photos/600/600?random=13', alt: 'Full Metal' }],
    stock_status: 'instock',
    attributes: []
  },
  {
    id: 104,
    name: 'Bardahl B2 Oil Treatment',
    slug: 'bardahl-b2',
    price: 450,
    description: 'Класична присадка для стабілізації в\'язкості оливи при високих температурах.',
    short_description: 'Зменшує димність та витрату оливи.',
    categories: [CATEGORIES[1]],
    images: [{ src: 'https://picsum.photos/600/600?random=14', alt: 'B2 Treatment' }],
    stock_status: 'instock',
    attributes: []
  },
  {
    id: 105,
    name: 'Bardahl XTC 10W40',
    slug: 'bardahl-xtc-10w40',
    price: 980,
    description: 'Напівсинтетична олива для змішаного автопарку з відмінними миючими властивостями.',
    short_description: 'Надійний захист для авто з пробігом.',
    categories: [CATEGORIES[0]],
    images: [{ src: 'https://picsum.photos/600/600?random=15', alt: 'XTC 10W40' }],
    stock_status: 'instock',
    attributes: [{ name: 'Об\'єм', options: ['1L', '4L'] }]
  }
];
