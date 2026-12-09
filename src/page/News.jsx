
import React, { useEffect, useState } from 'react'
import { useNewsContentProvider } from '../context/NewsContent.jsx'
import { FaRegComment, FaRegClock } from "react-icons/fa";
import Loader from '../Components/Loader.jsx'

const News = () => {
    const { news, setNews, fetchNews } = useNewsContentProvider()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const getNews = async () => {
            try {
                const data = await fetchNews()
                setNews(data.articles)
            } catch (error) {
                console.error("Failed to fetch news:", error)
            } finally {
                setLoading(false)
            }
        }

        getNews()
    }, [])

    const filteredNews = news.filter(item => {
        return item.urlToImage !== null || item.urlToImage
    })

    if (loading) {
        return <p className="text-center py-10">
            <Loader />
        </p>
    }

    return (
        <div className="
            grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3
            auto-rows-fr gap-6 mb-8">
            {filteredNews.length > 0 ? (
                filteredNews.map((item, index) => (
                    <div key={index}
                        className="h-full flex flex-col overflow-hidden 
                             rounded-xl bg-gray-900 border-gray-800                      
                             shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="w-full h-50 shrink-0 overflow-hidden">
                            <img
                                className="w-full h-full object-cover
                                    hover:scale-100 transition-transform
                                    duration-500"
                                src={item.urlToImage}
                                alt={item.title}
                            />
                        </div>
                        <div className="flex flex-col flex-1 p-4">
                            <p className="text-sm font-semibold  mb-2">
                                {item.source.name}
                            </p>
                            <h2 className="text-xl text-white mb-3 line-clamp-2
                                min-h-[3.5rem]">
                                {item.title}
                            </h2>
                            <p className="text-sm leading-6 line-clamp-3 mb-2.5
                                min-h-[4.5rem] ">
                                {item.description}
                            </p>
                            <div className="mt-auto pt-4 border-t border-gray-200
                                dark:border-gray-700 flex items-center justify-between
                                gap-2 ">
                                <div className=" flex items-center gap-3
                                    text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <FaRegClock />
                                        {item.publishedAt
                                            ? new Date(item.publishedAt).toLocaleDateString()
                                            : "Recent"
                                        }
                                    </span>

                                    <span className='border-l-2 h-3'></span>

                                    <span className="flex items-center gap-1 pl-3 border-gray-300">
                                        <FaRegComment />
                                        News
                                    </span>                                    
                                </div>
                                <button
                                    onClick={() => window.open(item.url, '_blank'
                                    )}
                                    className="
                                            font-semibold
                                        text-sm whitespace-nowrap ">
                                    Read More 
                                </button>

                            </div>

                        </div>

                    </div>

                ))
            )
                :
                (
                    <div className="col-span-full text-center py-12">
                       
                    </div>
                )
            }

        </div>
    )
}

export default News
