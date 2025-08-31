import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaGlobe, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Hero({ onJump }) {
  const headline = "Full‑Stack Developer • API Craftsman • UI Tinkerer"
  const [text, setText] = useState('')
  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      setText(headline.slice(0, i))
      i++
      if (i > headline.length) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative pt-28">
      <div className="absolute inset-0 -z-10">
        <div className="h-[88vh] bg-hero-gradient"></div>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center text-white">
          <motion.img
            src="https://i.insider.com/5fbe98c550e71a0011557672?width=700"
            alt="B Kavya portrait"
            className="w-40 h-40 rounded-full ring-4 ring-white/70 shadow-2xl mb-6 object-cover"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          <h1 className="text-5xl md:text-6xl font-extrabold">Hi, I’m <span className="text-yellow-300">B Kavya</span></h1>
          <p className="mt-4 text-lg md:text-2xl font-semibold tracking-wide">{text}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="https://kavyaportfolioa.netlify.app/" target="_blank" className="btn-primary">
              <FaGlobe /> View Portfolio
            </a>
            <a href="https://github.com/kavyab2922" target="_blank" className="btn-outline">
              <FaGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/b-kavya-044b4b288/" target="_blank" className="btn-outline">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="mailto:bkavyashree2003@gmail.com" className="btn-outline">
              <FaEnvelope /> Email
            </a>
          </div>

          <div className="mt-12">
            <button onClick={() => onJump('projects')} className="text-white/90 hover:text-white font-semibold underline underline-offset-4">
              Explore my work ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
