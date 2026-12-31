import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Manager from './components/Manager'

function App() {
  

  return (
    <>
     <div className='bg-[#e2f3e9]'>
    <Navbar/>
    <Manager/>
    <Footer/>
    </div>
    </>
  )
}

export default App
