/**
 * PricingCard.jsx
 *
 * Displays the two session pricing tiers side by side, each with a full
 * "What's included" list. Accepts an `onBook` callback so the parent can
 * scroll to the booking form.
 */

// Check mark icon reused per included item
function Check() {
  return (
    <svg className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9
           10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"/>
    </svg>
  )
}

export default function PricingCard({ onBook }) {
  const TIERS = [
    {
      name:        'The Essentials Session',
      price:       '$89',
      original:    '$109',
      duration:    '45 minutes',
      description: 'Best for parents who\'ve narrowed their choices and want focused expert guidance on 1–2 specific products they\'re already comparing.',
      highlight:   false,
      included: [
        'Focused guidance on 1–2 specific products you\'re comparing',
        'Hands-on demonstration in your home',
        'Personalized recommendations based on your lifestyle and vehicle',
        'Professional CPST-certified installation of any car seats in your vehicle (if applicable)',
        'Manufacturer registration completed on your behalf',
        'Follow-up email with resources, recommended retailers, and product links',
      ],
    },
    {
      name:        'The Full Travel System',
      price:       '$129',
      original:    '$159',
      duration:    '75 minutes',
      description: 'Best for parents starting from scratch — a comprehensive walkthrough of strollers, car seats, and carriers as a complete, coordinated travel system.',
      highlight:   true,
      included: [
        'Comprehensive walkthrough of strollers, car seats, and carriers as a complete travel system',
        'Hands-on demonstration of multiple options across all three categories',
        'Coordinated recommendations that work together (stroller + car seat + carrier)',
        'Professional CPST-certified installation of any car seats in your vehicle',
        'Manufacturer registration completed on your behalf',
        'Personalized fit assessment for any baby carriers',
        'Follow-up email with resources, recommended retailers, and product links',
      ],
    },
  ]

  return (
    <div className="space-y-5">
      {/* Founding customer pricing note */}
      <p className="text-sm text-sage-700 font-medium bg-sage-50 border border-sage-200
                    rounded-xl px-4 py-2.5 inline-block">
        Founding customer pricing — available for our first customers at launch.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`
              card p-6 flex flex-col
              ${tier.highlight
                ? 'border-navy-300 ring-1 ring-navy-300'
                : 'border-cream-200'
              }
            `}
          >
            {/* Highlight badge */}
            {tier.highlight && (
              <span className="tag mb-3 self-start">Most popular</span>
            )}

            <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
              {tier.name}
            </h3>
            <p className="text-stone-500 text-sm mb-4">{tier.duration}</p>

            {/* Price with strikethrough regular rate */}
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-4xl font-serif font-semibold text-stone-800">
                {tier.price}
              </span>
              <span className="text-stone-400 text-sm line-through">{tier.original}</span>
            </div>
            <p className="text-xs text-stone-400 mb-5">founding customer pricing</p>

            <p className="text-stone-500 text-sm leading-relaxed mb-5">
              {tier.description}
            </p>

            {/* What's included */}
            <ul className="space-y-2 mb-6 flex-1">
              {tier.included.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check />
                  <span className="text-stone-600 text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onBook}
              className={tier.highlight ? 'btn-primary w-full' : 'btn-secondary w-full'}
            >
              Book This Session
            </button>
          </div>
        ))}

        {/* No-obligation note */}
        <div className="sm:col-span-2 flex items-start gap-2 text-sm text-stone-500
                        bg-sand-50 border border-sand-200 rounded-xl px-4 py-3">
          <svg className="w-4 h-4 text-sage-400 mt-0.5 shrink-0" fill="none"
               stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <p>
            <strong className="font-medium text-stone-700">No obligation to purchase.</strong>{' '}
            Your session fee covers expert consultation time — we'll point you to the best
            authorized retailer and current pricing after your session.
          </p>
        </div>
      </div>
    </div>
  )
}
