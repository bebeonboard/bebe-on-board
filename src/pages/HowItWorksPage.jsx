import { useNavigate } from 'react-router-dom'

// ── Full step details ─────────────────────────────────────────────
const STEPS = [
  {
    number: '01',
    title: 'Tell Us About Your Family',
    body: `Use our smart gear comparison tool to share a little about your lifestyle, budget, and needs. Are you navigating city sidewalks or suburban trails? A compact car or an SUV? A first baby or adding to the crew? In just a few minutes, our AI-powered tool narrows the market down to the options that actually make sense for you.`,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Book Your In-Home Demo',
    body: `Choose a time that works for you and Jamie will come to you — your home, your driveway, your car. Sessions are available with as little as 48 hours notice, and appointments are grouped geographically so you get the most convenient scheduling possible.`,
    sessionOptions: [
      { label: 'The Essentials Session', detail: '45 min, focused on 1–2 products', price: '$89', original: '$109' },
      { label: 'The Full Travel System', detail: '75 min, complete stroller · car seat · carrier system', price: '$129', original: '$159' },
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Try Everything That Matters',
    body: `Jamie brings the gear to you and walks you through each option in real time. Fold the stroller with one hand. Install the car seat in your actual vehicle. Wear the carrier around your own living room. Ask every question you have. This is what confident purchasing feels like.`,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Buy With Confidence',
    body: `Walk away knowing exactly what's right for your family. There's no obligation to purchase and no sales pressure — ever. When you're ready to buy, we'll point you to the best authorized retailer and current pricing available.`,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
      </svg>
    ),
  },
]

// ── FAQ items ─────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'What areas do you serve?',
    a: 'bebé on board currently serves North Jersey. Don\'t see your area? Reach out — we\'re growing.',
  },
  {
    q: 'What gear categories do you cover?',
    a: 'We demo strollers, car seats, and baby carriers. The Essentials Session provides focused guidance on 1–2 specific products you\'re already comparing. The Full Travel System walks through all three categories as a coordinated travel system.',
  },
  {
    q: 'Is there any obligation to purchase after the session?',
    a: 'None at all. Your session fee covers expert consultation time. If you decide to buy, we\'ll point you to the best authorized retailer and pricing — no pressure, no upsell.',
  },
  {
    q: 'Do I need to use the comparison tool before booking?',
    a: 'We recommend it — it helps us tailor your session in advance so we make the most of your time together. But if you\'d rather just book and talk it through in person, that works too.',
  },
  {
    q: 'Is the gear sanitized between sessions?',
    a: 'Absolutely. All demonstration gear is cleaned and sanitized between every appointment.',
  },
  {
    q: 'How far in advance do I need to book?',
    a: 'We ask for at least 48 hours notice, though we do our best to accommodate last-minute requests based on availability.',
  },
  {
    q: 'What if I need to reschedule?',
    a: 'Life with a baby (or a baby on the way) is unpredictable. We offer free rescheduling with reasonable notice — just reach out as soon as you know.',
  },
  {
    q: 'How long is the introductory pricing available?',
    a: 'Introductory rates are available for a limited time while we build our North Jersey community. Book early to lock in the lower rate.',
  },
]

export default function HowItWorksPage() {
  const navigate = useNavigate()

  return (
    <main>
      {/* ── Page header ── */}
      <section className="bg-cream-100 section border-b border-cream-200">
        <div className="container-main max-w-2xl">
          <span className="tag mb-4 inline-block">How it works</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-4 leading-tight">
            Getting started is easier than choosing a stroller.
          </h1>
          <p className="text-stone-500 text-lg leading-relaxed">
            Four simple steps to finding gear you'll love — tested in the place that matters most.
          </p>
        </div>
      </section>

      {/* ── The four steps ── */}
      <section className="section bg-white">
        <div className="container-main max-w-3xl mx-auto">
          <div className="space-y-12">
            {STEPS.map((step, idx) => (
              <div key={step.number} className="flex gap-6 items-start">
                {/* Step number + icon */}
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-2xl bg-navy-50 border border-navy-100
                                  flex items-center justify-center text-navy-600">
                    {step.icon}
                  </div>
                  {/* Connector line */}
                  {idx < STEPS.length - 1 && (
                    <div className="w-px h-10 bg-cream-300" aria-hidden="true" />
                  )}
                </div>

                {/* Content */}
                <div className="pt-2 pb-4">
                  <span className="text-xs font-medium text-sand-500 tracking-widest uppercase mb-1 block">
                    Step {step.number}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-3">
                    {step.title}
                  </h2>
                  <p className="text-stone-500 leading-relaxed">
                    {step.body}
                  </p>
                  {/* Session pricing options (step 02 only) */}
                  {step.sessionOptions && (
                    <ul className="mt-4 space-y-2">
                      {step.sessionOptions.map((opt) => (
                        <li key={opt.label} className="flex items-baseline gap-2 text-sm text-stone-600">
                          <span className="text-sage-500 font-bold shrink-0">–</span>
                          <span>
                            <strong className="font-semibold">{opt.label}</strong>
                            {' — '}{opt.detail}{' '}
                            <span className="font-semibold text-stone-800">{opt.price}</span>
                            {' '}<span className="line-through text-stone-400">{opt.original}</span>
                            {' '}<span className="text-stone-400">introductory price</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section bg-cream-100 border-y border-cream-200">
        <div className="container-main max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-10 text-center">
            Common questions
          </h2>

          <div className="space-y-6">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="card bg-white border border-cream-200 p-6">
                <h3 className="font-serif font-semibold text-stone-800 mb-2">{q}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="bg-navy-700 section">
        <div className="container-main text-center text-white">
          <h2 className="font-serif text-3xl font-semibold mb-6">
            Ready to try before you buy?
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/book')}
              className="bg-white text-navy-700 font-semibold px-8 py-3.5 rounded-full
                         hover:bg-navy-50 transition-colors"
            >
              Book The Essentials — <span className="line-through opacity-60 font-normal">$109</span> $89
            </button>
            <button
              onClick={() => navigate('/book')}
              className="border-2 border-white/60 text-white font-semibold px-8 py-3.5 rounded-full
                         hover:bg-white/10 transition-colors"
            >
              Book The Full Travel System — <span className="line-through opacity-60 font-normal">$159</span> $129
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
