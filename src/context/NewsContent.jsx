import { Children, createContext, useContext } from "react";
import { useState } from 'react'
import apiInstance from "../config/axios";
const NewsContent = createContext()

const NewsContentProvider = ({ children }) => {

    const credientials = import.meta.env.VITE_API_KEY
    const [news, setNews] = useState([])

    const fetchNews = async (url = '/everything?q=us') => {
        const response = await apiInstance.get(`${url}&from=2026-11-30&to=2026-11-30&sortBy=popularity&language=en&apiKey=${credientials}`)
        return response.data
    }

    const fetchTopHeadlines = async (url = '/top-headlines?country=us') => {
        const response = await apiInstance.get(`${url}&apiKey=${credientials}`)
        return response.data
    }

    return (
        <NewsContent.Provider value={{ news, setNews, fetchNews, fetchTopHeadlines }}>
            {children}
        </NewsContent.Provider>
    )
}

const useNewsContentProvider = () => {
    return useContext(NewsContent)
}

export { NewsContentProvider, useNewsContentProvider }
