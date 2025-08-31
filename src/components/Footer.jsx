import React from 'react'

export default function Footer() {
  return (
    <footer className="py-8 border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Kavya • Crafted with React & Tailwind</p>
        <div className="text-xs text-slate-500">
          Built for portfolio showcase • Open to opportunities ✨
        </div>
      </div>
    </footer>
  )
}
