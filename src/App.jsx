import { useState } from 'react'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contacts from './pages/Contacts'
import Footer from './pages/Footer'
import Loader from './pages/Loader'
import ScrollProgress from './pages/ScrollProgress'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  if (loading) return <Loader onFinish={() => setLoading(false)} />

  return (
    <div className="container">
      <ScrollProgress />
      <Navbar />
      <Home />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contacts />
      <Footer />
    </div>
  )
}

export default App
