import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

function Contacts() {
  const form = useRef()
  const [status, setStatus] = useState('')

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('sending')
    emailjs.sendForm('service_xxxxxxx', 'template_xxxxxxx', form.current, 'your_public_key')
      .then(() => { setStatus('sent'); form.current.reset() })
      .catch(() => setStatus('error'))
  }

  return (
    <section id='contacts'>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>contacts</h2>

        <div className="contact-cards">
          <a href="mailto:jabirnkb@gmail.com" className="contact-card">
            <FaEnvelope className="contact-icon" />
            <span className="contact-label">Email</span>
            <span className="contact-value">jabirnkb@gmail.com</span>
          </a>

          <a href="https://linkedin.com/in/muhammedjabirn" target="_blank" rel="noopener noreferrer" className="contact-card">
            <FaLinkedin className="contact-icon" />
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">Connect with me →</span>
          </a>

          <a href="https://github.com/jabir-n" target="_blank" rel="noopener noreferrer" className="contact-card">
            <FaGithub className="contact-icon" />
            <span className="contact-label">GitHub</span>
            <span className="contact-value">View my work →</span>
          </a>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="user_name" placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="user_email" placeholder="Your email" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea name="message" placeholder="Your message" rows="5" required />
          </div>
          <button type="submit">{status === 'sending' ? 'Sending...' : 'Send message'}</button>
          {status === 'sent' && <p className="form-status success">Message sent successfully.</p>}
          {status === 'error' && <p className="form-status error">Something went wrong. Try again.</p>}
        </form>
      </motion.div>
    </section>
  )
}

export default Contacts