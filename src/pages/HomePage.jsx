import { useNavigate } from 'react-router-dom'
import HeroSection   from '../components/home/HeroSection'
import HowItWorks    from '../components/home/HowItWorks'
import CategoryCards from '../components/home/CategoryCards'
import GiftCallout   from '../components/gift/GiftCallout'

// ── Trust band items ──────────────────────────────────────────────
const TRUST_ITEMS = [
  'Certified Passenger Safety Technician (CPST)',
  'All demo gear cleaned and sanitized between sessions',
  'Neutral expert advice — no sales pressure, ever',
  'Introductory pricing now available',
]

// ── Testimonial placeholders (replace with real quotes after first sessions) ──
const TESTIMONIALS = [
  { initials: 'A.M.', label: 'Client · Coming soon' },
  { initials: 'S.K.', label: 'Client · Coming soon' },
  { initials: 'J.P.', label: 'Client · Coming soon' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <main>

      {/* 1 ── Hero */}
      <HeroSection />

      {/* 2 ── Problem / Solution band */}
      <section className="bg-navy-900 text-white py-14">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-sand-400 mb-3">
                The old way
              </p>
              <p className="text-navy-300 leading-relaxed text-sm">
                Hours of research. Showroom demos surrounded by strangers. Expensive guesses.
                Gear that doesn't fit your car, your hallway, or your life.
              </p>
            </div>

            <div className="md:border-x md:border-navy-700 md:px-10">
              <p className="text-xs font-medium tracking-widest uppercase text-sand-400 mb-3">
                The bebé on board way
              </p>
              <p className="text-white leading-relaxed text-sm font-medium">
                A CPST-certified consultant brings a curated premium selection to you.
                You try the right gear in your own space. You buy with total confidence.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-sand-400 mb-3">
                The result
              </p>
              <p className="text-navy-300 leading-relaxed text-sm">
                Gear you love, chosen without regret, from day one.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3 ── How It Works (4-step summary) */}
      <HowItWorks />

      {/* 4 ── Categories */}
      <CategoryCards />

      {/* 5 ── Social proof */}
      <section className="section bg-white border-y border-cream-200">
        <div className="container-main">
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-800 mb-10 text-center">
            What parents are saying about bebé on board
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.initials} className="card p-6 border border-cream-200 bg-cream-50">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-sand-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                {/* Placeholder quote */}
                <p className="text-stone-400 text-sm italic leading-relaxed mb-4">
                  Testimonial coming soon — check back after our first sessions.
                </p>
                <p className="text-xs font-medium text-stone-600">{t.initials}</p>
                <p className="text-xs text-stone-400">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 ── Trust band */}
      <section className="bg-cream-100 py-12 border-b border-cream-200">
        <div className="container-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_ITEMS.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <p className="text-stone-600 text-sm leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 ── Pricing */}
      <section className="section bg-white border-t border-cream-200">
        <div className="container-main">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-800 mb-3">
              Simple, transparent pricing.
            </h2>
            <p className="text-stone-500 max-w-md mx-auto">
              Introductory rates available for a limited time while we build our North Jersey community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {/* Tier 1 */}
            <div className="card border border-cream-200 p-7 flex flex-col">
              <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                The Essentials Session
              </h3>
              <p className="text-stone-500 text-sm mb-5">
                45 minutes · Focused on 1–2 products you&apos;re comparing
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-serif font-semibold text-stone-800">$89</span>
                <span className="text-stone-400 text-sm line-through">$109</span>
              </div>
              <p className="text-xs text-stone-400 mb-5">founding customer pricing</p>
              <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-1">
                Perfect for parents who've narrowed their choices and want focused,
                expert guidance on the specific products they're already comparing.
              </p>
              <button
                onClick={() => navigate('/book')}
                className="btn-secondary w-full text-sm"
              >
                Book The Essentials
              </button>
            </div>

            {/* Tier 2 */}
            <div className="card border border-navy-300 ring-1 ring-navy-300 p-7 flex flex-col">
              <span className="tag mb-3 self-start">Most popular</span>
              <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                The Full Travel System
              </h3>
              <p className="text-stone-500 text-sm mb-5">
                75 minutes · Complete stroller, car seat &amp; carrier system
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-serif font-semibold text-stone-800">$129</span>
                <span className="text-stone-400 text-sm line-through">$159</span>
              </div>
              <p className="text-xs text-stone-400 mb-5">founding customer pricing</p>
              <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-1">
                Ideal for parents starting from scratch — a comprehensive walkthrough of
                strollers, car seats, and carriers as a complete, coordinated travel system.
              </p>
              <button
                onClick={() => navigate('/book')}
                className="btn-primary w-full text-sm"
              >
                Book The Full Travel System
              </button>
            </div>
          </div>

          <p className="text-center text-stone-400 text-sm mt-6">
            No obligation to purchase. No upsell pressure. Ever.
          </p>
        </div>
      </section>

      {/* 7b ── Gift callout */}
      <GiftCallout />

      {/* 8 ── Closing CTA */}
      <section className="bg-navy-700 section">
        <div className="container-main text-center text-white">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
            Stop guessing. Start knowing.
          </h2>
          <p className="text-navy-200 mb-8 max-w-md mx-auto leading-relaxed">
            The right gear makes early parenthood easier. Let us help you find it —
            in the place where it actually matters.
          </p>
          <button
            onClick={() => navigate('/book')}
            className="bg-white text-navy-700 font-semibold px-8 py-3.5 rounded-full
                       hover:bg-navy-50 transition-colors"
          >
            Book Your Demo
          </button>
        </div>
      </section>

    </main>
  )
}
