import { useState } from 'react'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import About from './pages/about'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contacts from './pages/Contacts'
import Footer from './pages/Footer'
import ProjectCard from './pages/ProjectCard'
import './App.css'

function App() {
  return (
    <div className="container">

      <Navbar />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Contacts />
      <Footer />

    </div>
  )
}

export default App
