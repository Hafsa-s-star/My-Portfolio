import { useState } from 'react'
import Navbar from './components/animations/layout/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import './App.css'

function App() {
 
  return (
    <>
     <div className="min-h-screen bg-black">
      <Navbar/>

      <main>
        <Hero/>
      </main>
     </div>
    </>
  )
}

export default App
