import GiftForm from '../components/gift/GiftForm'

/**
 * GiftPage.jsx
 *
 * Dedicated landing page for gifting a bebé on board session.
 * Route: /gift
 *
 * Sections:
 *   1. Page header — headline and pitch
 *   2. How it works — 3-step strip
 *   3. Gift inquiry form
 */

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
      </svg>
    ),
    title: 'Fill out this form',
    desc:  'Tell us who you\'re gifting and which session you\'d like. Takes two minutes.',
  },
  {
    step: '02',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    title: 'We reach out',
    desc:  'We\'ll contact you within one business day to confirm details and arrange payment.',
  },
  {
    step: '03',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
    title: 'They get the experience',
    desc:  'We schedule directly with your recipient and show up ready to make it easy.',
  },
]

export default function GiftPage() {
  return (
    <main>

      {/* ── Page header ── */}
      <section className="bg-cream-100 section border-b border-cream-200">
        <div className="container-main text-center max-w-2xl mx-auto">
          <span className="tag mb-4 inline-block">For baby showers &amp; beyond</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-4">
            Give them time.<br className="hidden sm:block" /> Give them peace of mind.
          </h1>
          <p className="text-stone-500 text-lg leading-relaxed">
            The gift they didn't know to ask for. A bebé on board demo session means an expert
            comes to them — no research, no guessing, no overwhelm. Perfect for baby showers,
            grandparents, and anyone celebrating a new arrival.
          </p>
        </div>
      </section>

      {/* ── How gifting works ── */}
      <section className="bg-white section border-b border-cream-200">
        <div className="container-main max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 text-center mb-10">
            Here's how it works.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ step, icon, title, desc }) => (
              <div key={step} className="flex flex-col items-start">
                {/* Icon circle */}
                <div className="w-12 h-12 rounded-2xl bg-sage-100 text-sage-600
                                flex items-center justify-center mb-4 shrink-0">
                  {icon}
                </div>
                <p className="text-xs font-semibold text-stone-400 tracking-widest mb-1">
                  STEP {step}
                </p>
                <h3 className="font-serif text-lg font-semibold text-stone-800 mb-2">
                  {title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gift inquiry form ── */}
      <section className="bg-white section">
        <div className="container-main max-w-3xl mx-auto">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-1">
              Send a gift inquiry
            </h2>
            <p className="text-stone-500 text-sm">
              No payment required now — we'll be in touch with next steps.
            </p>
          </div>
          <GiftForm />
        </div>
      </section>

    </main>
  )
}
