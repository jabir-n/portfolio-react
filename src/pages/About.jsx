import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'

function About() {
  return (
    <section id='about'>
      <motion.div
       variants={fadeUp}
       initial="hidden"
       whileInView="visible"
       viewport={{once: true, amount: 0.3}}
       >

      <h2>about</h2>

      <p>
        I'm a Python Full-Stack Developer based in Kerala, focused on building
        dynamic, secure web applications with Django, MySQL, and modern
        front-end tools. My work spans backend logic and database design to
        responsive UI — from building RESTful APIs and authentication systems
        to structuring relational schemas and optimizing SQL queries for
        performance.
      </p>

      <p style={{ marginTop: '20px' }}>
        I recently completed a Python Django Full-Stack Developer internship
        at HACA Calicut, where I built an admin-side e-commerce management
        system — designing database schemas, implementing CRUD operations,
        and integrating Python with MySQL for real-time data handling. I also
        work with React and Tailwind on the front-end side, and I'm always
        learning — currently deepening my skills through an Advanced Python
        Django with AI certification.
      </p>

      <p style={{ marginTop: '20px' }}>
        I care about writing clean, maintainable code and building
        applications that are genuinely usable — not just functional.
      </p>
     </motion.div>
    </section>
  )
}

export default About