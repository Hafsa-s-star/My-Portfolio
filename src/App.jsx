import { useState } from 'react'
import Navbar from './components/animations/layout/Navbar.jsx'
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Services from './components/sections/Services.jsx';
import Testimonal from './components/sections/Testimonal.jsx';
import Contact from './components/sections/Contact.jsx';
import './App.css';

function App() {

  return (
    <>
      <div className="min-h-screen bg-black pb-[100vh]">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects/>
          <Services />
          <Testimonal />
          <Contact />
        </main>
      </div>
    </>
  )
}

export default App
