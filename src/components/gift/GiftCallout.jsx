import { Link } from 'react-router-dom'

/**
 * GiftCallout.jsx
 *
 * Homepage section promoting the gift-a-session flow.
 * Renders a sage-tinted card with copy on the left and
 * two compact session tiles on the right.
 * Used in HomePage.jsx after the pricing section.
 */

const SESSION_TILES = [
  {
    label:    'The Essentials Session',
    price:    '$89',
    original: '$109',
    duration: '45 min · Focused on 1–2 products',
  },
  {
    label:    'The Full Travel System',
    price:    '$129',
    original: '$159',
    duration: '75 min · Complete travel system',
    highlight: true,
  },
]

export default function GiftCallout() {
  return (
    <section className="section bg-white">
      <div className="container-main">
        <div className="bg-sage-50 border border-sage-200 rounded-2xl p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* ── Left: copy ── */}
            <div>
              <span className="tag mb-4 inline-block">The perfect baby shower gift</span>
              <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-3">
                The gift they didn't know to ask for.
              </h2>
              <p className="text-stone-500 leading-relaxed mb-6">
                Give the expecting parents in your life something they'll actually use —
                expert gear guidance at home, on their schedule. No registry needed.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Perfect for baby showers, grandparents, and co-workers celebrating a new arrival',
                  'Sessions start at $89 — thoughtful without being extravagant',
                  'We handle everything: scheduling, the demo, the follow-up',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-stone-600">
                    <svg className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586
                           7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"/>
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
              <Link to="/gift" className="btn-primary inline-flex">
                Gift a Session
              </Link>
            </div>

            {/* ── Right: compact session tiles ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
              {SESSION_TILES.map((tile) => (
                <div
                  key={tile.label}
                  className={`
                    card p-5 bg-white
                    ${tile.highlight
                      ? 'border-navy-300 ring-1 ring-navy-300'
                      : 'border-cream-200'
                    }
                  `}
                >
                  {tile.highlight && (
                    <span className="tag mb-2 inline-block text-xs">Most popular</span>
                  )}
                  <p className="font-serif font-semibold text-stone-800 text-sm mb-2">
                    {tile.label}
                  </p>
                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className="text-2xl font-serif font-semibold text-stone-800">
                      {tile.price}
                    </span>
                    <span className="text-stone-400 text-xs line-through">{tile.original}</span>
                  </div>
                  <p className="text-stone-400 text-xs">{tile.duration}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
