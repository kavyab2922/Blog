import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaGlobe } from 'react-icons/fa'

export default function Contact() {
  const onSubmit = (e) => {
    e.preventDefault()
    alert("Thank you for your message! I'll get back to you soon.")
    e.target.reset()
  }
  return (
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="section-title text-center text-white">Let’s Connect</h2>
      <div className="mt-10 grid md:grid-cols-2 gap-10">
        <div className="text-white">
          <h3 className="text-2xl font-bold">Get In Touch</h3>
          <p className="mt-4 text-slate-200">
            I’m excited to collaborate on innovative projects and chat about tech.
            Whether you need a developer or want to brainstorm an idea — ping me!
          </p>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3"><FaEnvelope /> <span>bkavyashree2003@gmail.com</span></div>
            <div className="flex items-center gap-3"><span>📞</span> <span>+91 8050769822</span></div>
            <div className="flex items-center gap-3"><span>📍</span> <span>Bengaluru, Karnataka</span></div>
          </div>
          <div className="mt-6 flex gap-4 text-2xl">
            <a className="hover:opacity-80" href="https://kavyaportfolioa.netlify.app/" target="_blank"><FaGlobe /></a>
            <a className="hover:opacity-80" href="https://github.com/kavyab2922" target="_blank"><FaGithub /></a>
            <a className="hover:opacity-80" href="https://www.linkedin.com/in/b-kavya-044b4b288/" target="_blank"><FaLinkedin /></a>
          </div>
        </div>
        <div className="glass rounded-2xl p-6 bg-white/10">
          <form onSubmit={onSubmit} className="space-y-4">
            <input className="w-full px-4 py-3 rounded-xl border border-slate-300" placeholder="Your Name" required />
            <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300" placeholder="Your Email" required />
            <textarea rows="5" className="w-full px-4 py-3 rounded-xl border border-slate-300" placeholder="Your Message" required></textarea>
            <button className="w-full btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}
