import React from 'react'
import ProjectCard from './ProjectCard'
import portfolioimg from '../assets/portfolio.png'
import debugimg from '../assets/debug.png'
import lotusimg from '../assets/lotus.png'

function Projects() {

  const projects=[{
    title:"PORTFOLIO WEBSITE",
    description:"personal portfolio built with react",
    image:portfolioimg,
    tech:"React,CSS",
    github:"...."
  },
    {
      title:"DEBUG AI",
      description:"ai tool for debuging code",
      image:debugimg,
      tech:"StreamLit,OpenAi"
    },
    {
      title:"LOTUS BISCOFF REPLICA",
      description:"lotus biscoff website replica built with html,css",
      image:lotusimg,
      tech:"Html,CSS"
    }
    ]
     

  return (
    <section id='projects'>

  <h2>Projects</h2>

  <div className="projects-container">

    {projects.map((project) => (

      <ProjectCard
        title={project.title}
        description={project.description}
        image={project.image}
        tech={project.tech}
      />

    ))}

  </div>

</section>
  )
}

export default Projects