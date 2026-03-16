import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const { pathname } = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Plant Care', to: '/plant-care' },
    { label: 'Blogs', to: '/blogs' },
  ]

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-[64px] flex items-center justify-between">

        {}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src="/icons/logo.svg" alt="GreenShop" width={32} height={32} />
          <span
            className="font-extrabold uppercase tracking-wider text-gray-800"
            style={{ fontSize: 15, letterSpacing: '0.08em' }}
          >
            GREENSHOP
          </span>
        </Link>

        {}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map(link => {
            const isActive = pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative text-[14px] font-semibold transition-colors pb-[2px]"
                style={{ color: isActive ? '#46A358' : '#3d3d3d' }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full"
                    style={{ background: '#46A358' }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {}
        <div className="hidden md:flex items-center gap-3">

          {}
          <div className="relative flex items-center">
            {searchOpen && (
              <input
                autoFocus
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                onBlur={() => { if (!searchVal) setSearchOpen(false) }}
                placeholder="Search..."
                className="absolute right-7 w-36 outline-none text-sm border-b border-gray-300 bg-transparent text-gray-700 pr-2 transition-all"
              />
            )}
            <button
              onClick={() => setSearchOpen(v => !v)}
              className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3d3d3d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>

          {}
          <button className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d3d3d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {}
            <span
              className="absolute top-0.5 right-0.5 w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: '#46A358' }}
            >
              0
            </span>
          </button>

          {}
          <Link
            to="/login"
            className="flex items-center gap-2 text-white text-[13px] font-bold px-5 py-[9px] rounded-full transition-colors"
            style={{ background: '#46A358' }}
            onMouseEnter={e => e.currentTarget.style.background = '#3a8f4c'}
            onMouseLeave={e => e.currentTarget.style.background = '#46A358'}
          >
            {}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Login
          </Link>
        </div>

        {}
        <button className="md:hidden p-2 rounded-full hover:bg-gray-50 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d3d3d" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

      </div>
    </header>
  )
}
