import React from 'react'

function ProjectCard({ title, description, image, tech }) {

  return (
    <div className='project-card'>

      <img className='project-image' src={image} alt="" />

      <h3>{title}</h3>

      <p>{description}</p>

      <p>{tech}</p>

    </div>
  )
}

export default ProjectCard