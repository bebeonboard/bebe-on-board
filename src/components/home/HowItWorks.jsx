import { useNavigate } from 'react-router-dom'

// Four-step summary — links to the full How It Works page
const STEPS = [
  {
    number: '01',
    title: 'Tell us about your family',
    description: 'Answer a few questions in our smart gear comparison tool.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Book your in-home demo',
    description: 'We come to you, on your schedule.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Try everything that matters',
    description: 'In your home, your driveway, your car.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Buy with confidence',
    description: 'Walk away knowing exactly what\'s right for your family.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const navigate = useNavigate()

  return (
    <section className="bg-white section border-y border-cream-200">
      <div className="container-main">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-800">
            Four steps to getting it right.
          </h2>
        </div>

        {/* Steps grid — 2-col on md, 4-col on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center md:items-start md:text-left"
            >
              {/* Connector line between steps (large screens only) */}
              {idx < STEPS.length - 1 && (
                <div
                  className="hidden lg:block absolute top-6 left-[calc(50%+2rem)] right-0 h-px bg-cream-300"
                  aria-hidden="true"
                />
              )}

              {/* Icon circle */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-navy-50 border border-navy-100
                              flex items-center justify-center text-navy-600 mb-4 shrink-0">
                {step.icon}
              </div>

              {/* Step number */}
              <span className="text-xs font-medium text-sand-500 tracking-widest uppercase mb-1">
                Step {step.number}
              </span>

              <h3 className="text-xl font-serif font-semibold text-stone-800 mb-2">
                {step.title}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Link to full How It Works page */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/how-it-works')}
            className="inline-flex items-center gap-1.5 text-navy-700 font-medium text-sm
                       hover:text-navy-900 transition-colors"
          >
            See How It Works
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
