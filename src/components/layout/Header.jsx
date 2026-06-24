import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

// ── Navigation items ────────────────────────────────────────────
const NAV_LINKS = [
  { to: '/how-it-works',   label: 'How It Works' },
  { to: '/advisor',        label: 'Stroller Advisor' },
  { to: '/find/strollers', label: 'Strollers' },
  { to: '/find/car-seats', label: 'Car Seats' },
  { to: '/find/carriers',  label: 'Carriers' },
  { to: '/gift',           label: 'Gift a Session' },
  { to: '/about',          label: 'About' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  // Active link style helper
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'text-navy-700'
        : 'text-stone-600 hover:text-navy-700'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-cream-200">
      <div className="container-main flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <img
            src="/logo-stork.svg"
            alt="bebé on board"
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/book')}
            className="btn-primary text-sm px-5 py-2"
          >
            Book a Session
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-cream-100 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            // X icon
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-cream-200 bg-white px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-cream-100">
            <button
              onClick={() => { navigate('/book'); setMenuOpen(false) }}
              className="btn-primary w-full text-sm"
            >
              Book a Session
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
