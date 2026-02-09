
import React from 'react';
import { Post, Language } from '@/types';
import { translations } from '@/translations';
import { Calendar, ChevronRight } from 'lucide-react';

const MOCK_POSTS: Post[] = [
  {
    id: 1,
    title: 'Технологія Polar Plus: чому це важливо?',
    excerpt: 'Дізнайтеся про унікальну молекулярну формулу Bardahl, яка створює неперевершений захисний шар.',
    date: '15.05.2024',
    image: 'https://picsum.photos/800/500?random=101'
  },
  {
    id: 2,
    title: 'Як правильно підготувати авто до літнього сезону',
    excerpt: 'Поради експертів щодо заміни олив та використання присадок у спекотну погоду.',
    date: '10.05.2024',
    image: 'https://picsum.photos/800/500?random=102'
  },
  {
    id: 3,
    title: 'Bardahl у професійному автоспорті',
    excerpt: 'Історія легендарного бренду на гоночних трасах світу: від Ле-Мана до ралі-рейдів.',
    date: '05.05.2024',
    image: 'https://picsum.photos/800/500?random=103'
  }
];

const BlogPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-5xl font-oswald font-bold uppercase mb-12 text-center">{t.nav.blog}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {MOCK_POSTS.map(post => (
          <article key={post.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border flex flex-col h-full">
            <div className="relative h-60 overflow-hidden">
              <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
              <div className="absolute top-4 left-4 bg-black text-[#ffcc00] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
                <Calendar size={12} /> {post.date}
              </div>
            </div>
            <div className="p-8 flex flex-col grow">
              <h2 className="text-xl font-bold mb-4 group-hover:text-[#ffcc00] transition-colors">{post.title}</h2>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">{post.excerpt}</p>
              <button className="mt-auto flex items-center gap-2 text-black font-bold text-xs uppercase tracking-widest hover:text-[#ffcc00] transition-colors">
                {t.common.read_more} <ChevronRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
