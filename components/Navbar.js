
    import Link from 'next/link'
    import { useState } from 'react'
    import { motion, AnimatePresence } from 'framer-motion'

    export default function Navbar(){
      const [open, setOpen] = useState(false)

      const links = [
        { href: '#about', label: 'About' },
        { href: '#menu', label: 'Menu' },
        { href: '#events', label: 'Events' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#contact', label: 'Contact', special: true }
      ]

      return (
        <nav className="w-full fixed z-40 top-0 left-0 backdrop-blur-md glass border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="#" className="flex items-center gap-3">
              <img src="/azurea.jpeg" alt="AZUREA HUB" className="h-10 w-10 rounded" />
              <span className="font-bold text-lg tracking-wider neon-glow">AZUREA HUB</span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-6 text-sm">
              {links.map((l) => (
                l.special ? (
                  <a key={l.href} href={l.href} className="bg-neon/6 px-4 py-2 rounded-md neon-border hover:scale-105 transition-shadow">{l.label}</a>
                ) : (
                  <a key={l.href} href={l.href} className="hover:neon-glow transition">{l.label}</a>
                )
              ))}
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden">
              <button
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((s) => !s)}
                className="p-2 rounded-md bg-white/3 hover:bg-white/6 focus:outline-none focus:ring-2 focus:ring-neon"
              >
                <svg className={`w-6 h-6 transition-transform ${open ? 'rotate-90' : ''}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="url(#g)" strokeWidth="1.5" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#00ff7f"/><stop offset="1" stopColor="#d4af37"/></linearGradient>
                  </defs>
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          <AnimatePresence>
            {open && (
              <motion.div
                key="mobile-menu"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
                className="md:hidden bg-black/95 border-t border-white/5 backdrop-blur-md"
              >
                <div className="px-6 py-4 flex flex-col gap-3">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`block py-3 px-2 rounded text-lg ${l.special ? 'bg-neon/6 neon-border text-black font-semibold' : 'text-gray-200 hover:neon-glow'}`}
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )
    }
