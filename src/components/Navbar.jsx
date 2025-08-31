import React from 'react'
import { FaCode, FaHome, FaUser, FaBriefcase, FaGraduationCap, FaTools, FaCodeBranch, FaBlog, FaEnvelope } from 'react-icons/fa'

const items = [
  { id: 'home', label: 'Home', icon: <FaHome /> },
  { id: 'about', label: 'About', icon: <FaUser /> },
  { id: 'experience', label: 'Experience', icon: <FaBriefcase /> },
  { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
  { id: 'skills', label: 'Skills', icon: <FaTools /> },
  { id: 'projects', label: 'Projects', icon: <FaCodeBranch /> },
  { id: 'blog', label: 'Blog', icon: <FaBlog /> },
  { id: 'contact', label: 'Contact', icon: <FaEnvelope /> },
]

export default function Navbar({ active, onJump }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mt-4"></div>
        <div className="glass rounded-2xl px-4 py-3 flex items-center justify-between">
          <div className="font-black tracking-tight text-white/90 bg-slate-900 px-3 py-2 rounded-xl flex items-center gap-2">
            <FaCode /> Kavya.dev
          </div>
          <ul className="hidden md:flex gap-2">
            {items.map(it => (
              <li key={it.id}>
                <button
                  onClick={() => onJump(it.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold hover:bg-slate-100 transition flex items-center gap-2 ${active===it.id ? 'bg-slate-900 text-white hover:bg-slate-900' : 'text-slate-700'}`}
                >
                  <span className="text-base">{it.icon}</span>
                  {it.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="md:hidden px-3 py-2 text-slate-700 font-semibold">Menu</button>
        </div>
      </div>
    </nav>
  )
}
