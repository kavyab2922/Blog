import React from 'react'

const posts = [
  {
    title: 'Building Scalable APIs with Spring Boot',
    date: 'August 2025',
    time: '5 min read',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=700&fit=crop',
    tags: ['Spring Boot','API Design','Performance'],
    excerpt: 'Lessons learned from building RESTful services, squeezing latency, and keeping code clean as features grow.'
  },
  {
    title: 'Blockchain in Product Authentication',
    date: 'July 2025',
    time: '7 min read',
    img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&h=700&fit=crop',
    tags: ['Blockchain','Security','Innovation'],
    excerpt: 'A practical journey of adding tamper‑evidence to supply chains while keeping UX friendly for real people.'
  },
  {
    title: 'React Best Practices for Modern UIs',
    date: 'June 2025',
    time: '6 min read',
    img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=700&fit=crop',
    tags: ['React','Frontend','UI/UX'],
    excerpt: 'Hooks, composition, and small UX wins that make interfaces feel snappy and thoughtful.'
  },
]

export default function Blog() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title text-center">Latest Blog Posts</h2>
      <div className="mt-10 grid md:grid-cols-3 gap-8">
        {posts.map((p, i) => (
          <article key={i} className="card bg-white overflow-hidden">
            <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="flex justify-between text-xs text-slate-500">
                <span>{p.date}</span><span>{p.time}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-800 hover:text-indigo-600 cursor-pointer">{p.title}</h3>
              <p className="mt-2 text-slate-600">{p.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map(t => <span key={t} className="badge">{t}</span>)}
              </div>
              <button className="mt-4 font-semibold text-indigo-600 hover:text-indigo-800">Read More →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
