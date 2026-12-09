
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import "tailwindcss";
import {NewsContentProvider} from './context/NewsContent.jsx'
import Footer from './Components/Footer.jsx';



createRoot(document.getElementById('root')).render(
        <NewsContentProvider>
            <App />
            <Footer/>
        </NewsContentProvider>
)

