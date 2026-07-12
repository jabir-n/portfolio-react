import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'

function Skills() {
  const languages = ["Python", "JavaScript", "HTML5", "CSS3", "SQL"]
  const frameworks = ["Django", "React", "Bootstrap", "Tailwind CSS"]
  const databases = ["MySQL", "SQLite"]
  const libraries = ["NumPy", "Pandas", "Matplotlib", "Framer Motion"]
  const concepts = ["OOP", "CRUD Operations", "REST APIs", "MVC Architecture"]

  const skillGroups = [
    { title: "Languages", items: languages },
    { title: "Frameworks", items: frameworks },
    { title: "Databases", items: databases },
    { title: "Libraries", items: libraries },
    { title: "Core Concepts", items: concepts },
  ]

  return (
    <section id='skills'>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>skills</h2>

        <div className="skills-container">
          {skillGroups.map((group) => (
            <div className="skills-box" key={group.title}>
              <h3>{group.title}</h3>
              {group.items.map((item) => (
                <span className="skill-pill" key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills