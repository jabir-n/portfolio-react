import React from 'react'

function Skills() {

  const languages = ["Python", "JavaScript", "HTML"]

  const libraries = ["React", "NumPy"]

  const framework = ["Django"]

  return (
    <section id='skills'>

      <h2>Skills</h2>

      <div className="skills-container">

        <div className="skills-box">

          <h3>Languages</h3>

          {languages.map((lang) => (
            <span className="skill-pill">{lang}</span>
          ))}

        </div>

        <div className="skills-box">

          <h3>Libraries</h3>

          {libraries.map((libr) => (
            <span className="skill-pill">{libr}</span>
          ))}

        </div>

        <div className="skills-box">

          <h3>Frameworks</h3>

          {framework.map((frwork) => (
            <span className="skill-pill">{frwork}</span>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills