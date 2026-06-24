import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',               label: 'Home' },
  { to: '/how-it-works',   label: 'How It Works' },
  { to: '/find/strollers', label: 'Gear Comparison' },
  { to: '/book',           label: 'Book a Demo' },
  { to: '/gift',           label: 'Gift a Session' },
  { to: '/about',          label: 'About' },
  { to: '/about',          label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-navy-200 mt-auto">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="mb-3">
              {/* Logo — inverted to white for dark background */}
              <img
                src="/logo-stork.svg"
                alt="bebé on board"
                className="h-9 w-auto brightness-0 invert opacity-80"
              />
            </div>
            <p className="text-sm leading-relaxed text-navy-300 max-w-xs">
              Gear you can trust. Advice you can feel.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-medium text-navy-400 mb-3">
              Navigate
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-medium text-navy-400 mb-3">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-navy-300">
              <li>
                {/* TODO: Replace with your actual email */}
                <a
                  href="mailto:[your business email]"
                  className="hover:text-white transition-colors"
                >
                  [your business email]
                </a>
              </li>
              <li>Serving North Jersey</li>
              <li className="text-navy-400 text-xs pt-1">
                We typically respond within one business day.
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="border-t border-navy-800 pt-6 mb-4">
          <p className="text-xs text-navy-500 leading-relaxed max-w-2xl">
            Session fees are non-refundable. bebé on board provides expert consultation services.
            Product purchases are facilitated through authorized third-party retailers.
          </p>
        </div>

        {/* Legal bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-navy-400">
          <p>© {year} bebé on board LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
