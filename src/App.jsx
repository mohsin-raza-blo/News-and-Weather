import React from 'react'
import Navbar from './Components/Navbar'
import Category from './Components/Category'
import News from './page/News'
import Weather from './Components/Weather'
import Footer from './Components/Footer'


function App() {
  return (
    <div>
     <Navbar/>
     <Weather />
     <Category/>
     <News/>
     
    </div>
  )
}

export default App
