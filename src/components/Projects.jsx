import React from 'react'
import { FaGithub } from 'react-icons/fa'

const data = [
  {
    title: "Fake Product Identification System",
    desc: "Blockchain‑backed authenticity checks with secure APIs and transparent supply‑chain flows.",
    img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&h=700&fit=crop",
    tech: ["React", "Java", "Blockchain", "SQL", "REST API"],
    github: "https://github.com/kavyab2922/Fake-product-Identification-using-blockchain",
    highlights: ["Secure API Design", "Supply Chain Transparency", "Counterfeit Prevention"]
  },
  {
    title: "Inventory Management System",
    desc: "Multi‑tenant stocks, employees, payments — React + Spring Boot with PostgreSQL and Tailwind.",
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&h=700&fit=crop",
    tech: ["React (Vite)", "Spring Boot", "PostgreSQL", "Tailwind CSS"],
    github: "",
    highlights: ["Payment Integration", "Stock Tracking", "Employee Management", "Cloud Deployment"]
  },
]

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title text-center">Featured Projects</h2>
      <div className="mt-10 grid md:grid-cols-2 gap-8">
        {data.map((p, i) => (
          <div key={i} className="card overflow-hidden bg-white">
            <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-800">{p.title}</h3>
              <p className="mt-2 text-slate-600">{p.desc}</p>
              <div className="mt-4">
                <h4 className="font-semibold">Key Features</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.highlights.map(h => <span key={h} className="badge">{h}</span>)}
                </div>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold">Tech</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.tech.map(t => <span key={t} className="badge">{t}</span>)}
                </div>
              </div>
              {p.github && (
                <a href={p.github} target="_blank" className="btn-outline mt-4 inline-flex">
                  <FaGithub /> View Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
