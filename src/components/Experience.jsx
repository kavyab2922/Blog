import React from 'react'
import { FaLaptopCode } from 'react-icons/fa'

export default function Experience() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <h2 className="section-title text-center">Professional Journey</h2>
      <div className="mt-10 grid gap-6">
        <div className="card bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full grid place-items-center">
              <FaLaptopCode className="text-2xl" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Software Engineer Intern</h3>
              <p className="text-indigo-100">Smaatix India • Apr 2025 – Present</p>
            </div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <ul className="space-y-2">
              <li>• Built end‑to‑end web apps with Spring Boot & React</li>
              <li>• Designed REST APIs for speed and scalability</li>
              <li>• Contributed in Agile sprints with clean, maintainable code</li>
            </ul>
            <div>
              <h4 className="font-semibold mb-2">Tech I touch</h4>
              <div className="flex flex-wrap gap-2">
                {['Spring Boot','React','MySQL','Git','PostgreSQL'].map(t => <span key={t} className="bg-white/20 px-3 py-1 rounded-full text-sm">{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
