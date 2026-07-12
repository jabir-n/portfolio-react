import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'
import ProjectCard from './ProjectCard'
import portfolioimg from '../assets/portfolio.png'
import debugimg from '../assets/debug.png'
import lotusimg from '../assets/lotus.png'

function Projects() {

  const projects = [
    {
      title: "Personal Hub Dashboard",
      description: "A centralized dashboard for organizing gaming, study, productivity, and favorite web links in one place — with dynamic filtering, search, and bookmark management. Built with reusable React components and Local Storage persistence.",
      image: portfolioimg, // swap this for your dashboard screenshot when ready
      tech: "React, JavaScript, Tailwind CSS, Framer Motion",
      github: "https://github.com/jabir-n/personal-hub-dashboard",
      linkedin: "https://www.linkedin.com/posts/muhammedjabirn_personal-hub-dashboard-react-js-javascript-ugcPost-7470759458470539264-f1qu"
    },
    {
      title: "Debug AI",
      description: "An AI-powered tool that analyzes and debugs code, helping identify issues and suggest fixes using OpenAI's models through a simple Streamlit interface.",
      image: debugimg,
      tech: "Python, Streamlit, OpenAI",
      github: "https://github.com/jabir-n/debug-gen",
      linkedin: "https://www.linkedin.com/posts/muhammedjabirn_python-streamlit-openai-activity-7439909089490554880-gWaA"
    },
    {
      title: "Task Approval & Work Tracking System",
      description: "A task management system for admins to create, assign, and track team tasks — with role-based authentication, a full task workflow (start, progress, submit), an admin approval process, and a dashboard showing task statistics.",
      image: lotusimg, // swap for a real screenshot when ready
      tech: "Django, Python, SQLite, HTML, Bootstrap",
      github: "https://github.com/jabir-n/Taskmanager-django",
      linkedin: "https://www.linkedin.com/posts/muhammedjabirn_task-management-system-django-python-activity-7469698519340261376-ywg-"
    }
  ]

  return (
    <section id='projects'>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2>projects</h2>
      </motion.div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.15 }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              tech={project.tech}
              github={project.github}
              linkedin={project.linkedin}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects