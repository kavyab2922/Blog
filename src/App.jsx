import React, { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Blog from './components/Blog.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [active, setActive] = useState('home')
  const sections = ['home','about','experience','education','skills','projects','blog','contact']
  const refs = useRef({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.2, 0.6, 1] }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <Navbar active={active} onJump={scrollTo} />
      <main className="">
        <section id="home"><Hero onJump={scrollTo} /></section>
        <section id="about" className="py-20"><About /></section>
        <section id="experience" className="py-20 bg-white"><Experience /></section>
        <section id="education" className="py-20 bg-slate-50"><Education /></section>
        <section id="skills" className="py-20 bg-white"><Skills /></section>
        <section id="projects" className="py-20 bg-slate-50"><Projects /></section>
        <section id="blog" className="py-20 bg-white"><Blog /></section>
        <section id="contact" className="py-20 bg-slate-900"><Contact /></section>
      </main>
      <Footer />
    </div>
  )
}
