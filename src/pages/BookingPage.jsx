import { useNavigate, Link } from 'react-router-dom'
import { useRef } from 'react'
import PricingCard from '../components/booking/PricingCard'
import BookingForm  from '../components/booking/BookingForm'

// What's included — applies to both session tiers
const INCLUDED = [
  'Hands-on demonstration in your home, driveway, and vehicle',
  'Professional CPST-certified car seat installation in your vehicle',
  'Manufacturer registration completed on your behalf',
  'Honest, neutral advice — no upsell, no pressure',
  'Follow-up email with resources, recommended retailers, and product links',
]

export default function BookingPage() {
  const formRef = useRef(null)
  const navigate = useNavigate()

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      {/* ── Page header ── */}
      <section className="bg-cream-100 section border-b border-cream-200">
        <div className="container-main text-center max-w-2xl mx-auto">
          <span className="tag mb-4 inline-block">In-home demo</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-4">
            Book your in-home demo.
          </h1>
          <p className="text-stone-500 text-lg leading-relaxed">
            Expert guidance in your home, your driveway, your car.
            Zero pressure. Zero obligation.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-main max-w-3xl mx-auto space-y-10">

          {/* What's included */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-5">
              What's included
            </h2>
            <ul className="space-y-3 mb-5">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-stone-600 text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-stone-500 text-sm">
              No obligation to purchase. Your session fee covers expert consultation time — we'll
              point you to the best authorized retailer and pricing after your demo.
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-cream-200" />

          {/* Pricing tiers */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-5">
              Choose your session
            </h2>
            <PricingCard onBook={scrollToForm} />
          </div>

          {/* Divider */}
          <div className="border-t border-cream-200" />

          {/* Gifting banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between
                          gap-4 bg-sand-50 border border-sand-200 rounded-2xl px-5 py-4">
            <div>
              <p className="font-medium text-stone-700 text-sm">Booking for someone else?</p>
              <p className="text-stone-500 text-sm mt-0.5">
                If you're gifting a session to an expecting parent, use the gift form instead —
                it's designed just for that.
              </p>
            </div>
            <Link to="/gift" className="btn-secondary text-sm whitespace-nowrap shrink-0">
              Gift a Session
            </Link>
          </div>

          {/* Booking form */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-2">
              Request an appointment
            </h2>
            <p className="text-stone-500 text-sm mb-5">
              Fill in your details and we'll reach out within 24 hours to confirm.
            </p>
            <BookingForm formRef={formRef} />
          </div>

          {/* Below-form reassurance */}
          <div className="border-t border-cream-200 pt-6 text-center">
            <p className="text-stone-500 text-sm mb-3">
              Not sure which session to book? Start with our gear comparison tool to clarify
              what you need most.
            </p>
            <button
              onClick={() => navigate('/find/strollers')}
              className="inline-flex items-center gap-1.5 text-navy-700 font-medium text-sm
                         hover:text-navy-900 transition-colors"
            >
              Explore Gear
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>

        </div>
      </section>
    </main>
  )
}
