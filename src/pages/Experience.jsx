import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'

function Experience() {
  return (
    <section id='experience'>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>experience</h2>

        <div className="experience-item">
          <div className="exp-header">
            <h3>Python Django Full-Stack Developer Intern</h3>
            <span className="exp-date">2025 — 2026</span>
          </div>
          <p className="exp-company">HACA Calicut</p>
          <ul>
            <li>Designed and developed an admin-side e-commerce management system using Python and MySQL</li>
            <li>Created relational database schemas with structured table relationships</li>
            <li>Implemented secure CRUD operations and integrated Python for dynamic database interaction</li>
          </ul>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience