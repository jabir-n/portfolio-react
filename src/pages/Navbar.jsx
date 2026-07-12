import React, { useState, useEffect } from 'react'
import { FaGithub, FaLinkedin, FaDownload, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa'

function Navbar() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  const links = ['home', 'about', 'experience', 'projects', 'skills', 'contacts']

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 150
      for (const id of links) {
        const el = document.getElementById(id)
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(id)
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMenuOpen(false)
    setActive(id)
  }

  return (
    <nav>
      <div className="nav-inner">
        <div className="nav-brand">~/jabir</div>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {links.map((id) => (
            <li key={id}>
              <a
              
                href={`#${id}`}
                className={active === id ? 'tab active' : 'tab'}
                onClick={() => handleLinkClick(id)}
              >
                {id}.jsx
                {active === id && <span className="cursor-blink">|</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
          <a href="https://github.com/jabir-n" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/muhammedjabirn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="/resume.pdf" download className="resume-btn">
            <FaDownload /> CV
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar