import React, { useEffect, useState } from 'react'

export default function Skills() {
  const [reveal, setReveal] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('skills')
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.6) setReveal(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cats = [
    { title: 'Programming Languages', items: [
      { name: 'Java', level: 90, color: 'bg-red-500' },
      { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
      { name: 'SQL', level: 80, color: 'bg-blue-500' },
    ]},
    { title: 'Frameworks & Libraries', items: [
      { name: 'Spring Boot', level: 88, color: 'bg-green-500' },
      { name: 'React', level: 85, color: 'bg-sky-500' },
      { name: 'REST APIs', level: 90, color: 'bg-purple-500' },
    ]},
    { title: 'Tools & Databases', items: [
      { name: 'MySQL', level: 85, color: 'bg-orange-500' },
      { name: 'PostgreSQL', level: 80, color: 'bg-indigo-600' },
      { name: 'Git & GitHub', level: 90, color: 'bg-slate-700' },
    ]},
  ]

  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title text-center">Technical Arsenal</h2>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {cats.map((cat, idx) => (
          <div key={idx} className="card bg-white p-6">
            <h3 className="text-lg font-bold text-center">{cat.title}</h3>
            <div className="mt-6 space-y-4">
              {cat.items.map((sk, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-medium">
                    <span>{sk.name}</span><span>{sk.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className={`h-2 ${sk.color} rounded-full transition-all duration-[1800ms]`}
                      style={{ width: reveal ? sk.level + '%' : '6%' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
