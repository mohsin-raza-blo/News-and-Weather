import React, { useState } from 'react'
import Wraper from './Wraper'
import { useNewsContentProvider } from '../context/NewsContent'
import Loader from './Loader'

const Category = () => {
    const categories = ['General', 'Business', 'Science', 'Health', 'Technology', 'Sport', 'Entertainment']
    const { setNews, fetchNews, news } = useNewsContentProvider()
    const [loading, setLoading] = useState(false)


    const handleCategory = async (e) => {
        setLoading(true)
        const targetValue = e.target.value

        if (targetValue) {
            setNews([])
             const data = await fetchNews(`/everything?q=${targetValue}`)
             setNews(data.articles)
            setLoading(false)
            
        }
        

    }

    return (

        <Wraper>
            <div className='mx-auto py-7 max-w-fit flex gap-7 md:horizonatl-scroll overflow-x-auto scroll-hidden'>
                {
                    categories.map(category => {
                        return (
                            <button onClick={handleCategory}
                                value={category}
                                className="cursor-pointer"
                                key={category}>{category}
                            </button>
                        )
                    })
                }
            </div>
            {loading && <Loader />}
        </Wraper>

    )
}

export default Category
