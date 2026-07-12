import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function ProjectCard({ title, description, image, tech, github, linkedin }) {
  return (
    <div className='project-card'>
      <img className='project-image' src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <p className="project-tech">{tech}</p>

      <div className="project-links">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="project-link">
            <FaGithub /> Code
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="project-link">
            <FaLinkedin /> Post
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectCard