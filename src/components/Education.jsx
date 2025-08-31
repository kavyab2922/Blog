import React from 'react'
import { FaGraduationCap, FaSchool } from 'react-icons/fa'

export default function Education() {
  const items = [
    {
      title: "Bachelor of Technology (B.Tech)",
      sub: "Information Science and Engineering",
      org: "M S Ramaiah University of Applied Sciences",
      meta: "Bengaluru • 2021 – 2025",
      note: "CGPA 8.0/10",
      icon: <FaGraduationCap />
    },
    {
      title: "Pre University College",
      sub: "Science",
      org: "Narayana PU College",
      meta: "Bengaluru • 2020 – 2021",
      note: "84.8%",
      icon: <FaSchool />
    },
    {
      title: "High School",
      sub: "CBSE",
      org: "Kendriya Vidyalaya, Kolar",
      meta: "2018 – 2019",
      note: "72.6%",
      icon: <FaSchool />
    }
  ]
  return (
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="section-title text-center">Education</h2>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={i} className="card p-6 bg-white">
            <div className="text-3xl mb-4 text-indigo-600">{it.icon}</div>
            <h3 className="text-xl font-bold text-slate-800">{it.title}</h3>
            <p className="text-slate-600 mt-1">{it.sub}</p>
            <p className="mt-2 font-semibold">{it.org}</p>
            <p className="subtle">{it.meta}</p>
            <div className="mt-3 badge">{it.note}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
