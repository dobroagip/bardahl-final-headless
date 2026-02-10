// src/pages/ContentPage.tsx
import React, { useEffect, useState } from 'react';

interface ContentPageProps {
  slug: string;
  lang: string;
  contentType?: 'pages' | 'posts'; // Добавляем выбор: страница или запись блога
}

const ContentPage: React.FC<ContentPageProps> = ({ slug, lang, contentType = 'pages' }) => {
  const [content, setContent] = useState({ title: '', body: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const languageCode = lang === 'uk' ? 'uk' : 'ru';
        // Динамический URL: тянет либо из /pages, либо из /posts
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/${contentType}?slug=${slug}&lang=${languageCode}`
        );
        const data = await response.json();
        
        if (data && data[0]) {
          setContent({
            title: data[0].title.rendered,
            body: data[0].content.rendered
          });
        }
      } catch (error) {
        console.error("Ошибка загрузки контента:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchContent();
  }, [slug, lang, contentType]);

  if (loading) return <div className="py-20 text-center">Загрузка...</div>;

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 uppercase font-oswald" 
          dangerouslySetInnerHTML={{ __html: content.title }} />
      <div className="prose prose-invert max-w-none text-slate-300" 
           dangerouslySetInnerHTML={{ __html: content.body }} />
    </div>
  );
};

export default ContentPage;