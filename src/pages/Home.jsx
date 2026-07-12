import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'

function Home() {
  return (
    <section id='home' className='hero'>

      <span className="status-badge">
        <span className="status-dot"></span>
        Available for opportunities
      </span>

      <motion.div
        className="home-content"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div className="home-text">
          <span className="eyebrow">$ whoami</span>
          <h1>Mohammed Jabir N</h1>
          <p>Building modern web applications with Python, Django and React.</p>
          <button onClick={() => document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' })}>
            Contact Me →
          </button>
        </div>
      </motion.div>

    </section>
  )
}

export default Home