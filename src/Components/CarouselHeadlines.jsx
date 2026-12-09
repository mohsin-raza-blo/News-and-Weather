
import React, { useEffect, useState } from 'react';
import { useNewsContentProvider } from '../context/NewsContent';
import Loader from './Loader';

const TopHeadlines = () => {
  const { fetchTopHeadlines } = useNewsContentProvider();

  const [headlines, setHeadlines] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const getHeadlines = async () => {
      try {
        const response = await fetchTopHeadlines();
        const articles = [...(response.articles || [])];


        for (let i = articles.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [articles[i], articles[j]] = [articles[j], articles[i]];
        }

        setHeadlines(articles.slice(0, 7));
      } catch (error) {
        console.log('Headline error:', error);
      } finally {
        setLoading(false);
      }
    };

    getHeadlines();
  }, []);


  useEffect(() => {
    if (headlines.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % headlines.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [headlines]);

  if (loading) {
    return (
      <div className="w-full h-full min-h-[360px] sm:min-h-[400px] 
      flex items-center justify-center rounded-2xl  bg-slate-100">                      
       <Loader />
      </div>
    );
  }

  if (!headlines.length) {
    return (
      <div className="w-full h-full min-h-[360px] sm:min-h-[400px] 
       flex items-center justify-center rounded-2xl   bg-slate-100">
        No headlines available.
      </div>
    )
  }

  const currentNews = headlines[currentIndex]

  return (
    <section className="w-full h-full min-w-0 min-h-0 flex flex-col">


      <a
        key={currentIndex}
        href={currentNews.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block flex-1 min-h-0 w-full overflow-hidden 
         rounded-2xl bg-slate-900 shadow-xl
          animate-headline-slide group">

        {currentNews.urlToImage ? (
          <img
            src={currentNews.urlToImage}
            alt={currentNews.title}
            className="relative w-full h-full object-cover transition-transform 
            duration-700 group-hover:scale-
            105"/>
        ) : (
          <div className="relative w-full h-full
           bg-gradient-to-br from-slate-800 to-slate-950" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t 
         from-black/95 via-black/35 to-black/10" />                       
        <div className="absolute bottom-0 left-0 w-full p-3 
         sm:p-5 md:p-6 text-white">                       
          <h2 className="text-sm sm:text-lg md:text-xl 
           font-bold leading-snug line-clamp-3 drop-shadow-lg">                                     
            {currentNews.title}
          </h2>
            <p className="mt-2 text-[10px] sm:text-xs md:text-sm 
               text-gray-200 leading-relaxed line-clamp-2">                                     
              {currentNews.description}
            </p>
          <div className="flex items-center gap-2 mt-3 text-[9px] 
          sm:text-xs text-gray-300">                          
            <span className="truncate max-w-[65%]">
              {currentNews.source.name }
            </span>
            <span>
              {currentNews.publishedAt
                ? new Date(currentNews.publishedAt).toLocaleDateString()
                : ''}
            </span>
          </div>
        </div>

      </a>
      {/* Dots make */}
      <div className="flex items-center justify-center gap-2 
      shrink-0 py-2 sm:py-3">                      
        {headlines.map((item, index) => (
          <button
            key={`${item.url}-${index}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show headline ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? 'w-6 bg-blue-600'
                : 'w-2 bg-gray-300 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default TopHeadlines;
