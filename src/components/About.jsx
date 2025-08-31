import React from 'react'

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title text-center">About Me</h2>
      <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://media.istockphoto.com/id/1311598658/photo/businessman-trading-online-stock-market-on-teblet-screen-digital-investment-concept.jpg?s=1024x1024&w=is&k=20&c=JZprgGDQ8xqa6iu0fyKJfKOlAvae0w9U-AdHeCT2kg4="
          alt="Coding workspace"
          className="rounded-2xl shadow-xl object-cover"
        />
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Curious mind. Builder at heart.</h3>
          <p className="mt-4 text-slate-600 leading-relaxed">
            I’m a B.Tech grad in Information Science & Engineering who loves turning complex problems into elegant, delightful software.
            These days I’m crafting web apps with <strong>Spring Boot</strong> and <strong>React</strong>, shaping clean APIs and building human‑friendly UIs.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Beyond the code, I’m driven by performance, security, and the tiny details that make products feel ✨polished✨.
            When something can be simpler or faster, I’ll find a way.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Problem Solver', 'Team Player', 'Quick Learner', 'Innovation‑Driven'].map(t => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
