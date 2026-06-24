import { useNavigate } from 'react-router-dom'

// Each category card
const CATEGORIES = [
  {
    slug: 'strollers',
    label: 'Strollers',
    tagline: 'From city-ready compacts to all-terrain adventurers — find the one that fits your life.',
    color: 'bg-navy-50 border-navy-200',
    iconColor: 'text-navy-600',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 4v4m0 0H7a4 4 0 00-4 4v1h14v-1a4 4 0 00-4-4h-1zm-5 9a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4z"/>
      </svg>
    ),
  },
  {
    slug: 'car-seats',
    label: 'Car Seats',
    tagline: 'Installed in your actual vehicle, by someone who knows what they\'re doing.',
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-500',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l1 1h1m8-1h3l3-4-1-4H14m-1 0h2"/>
      </svg>
    ),
  },
  {
    slug: 'carriers',
    label: 'Baby Carriers',
    tagline: 'Worn in your living room, adjusted to your body, before you commit.',
    color: 'bg-amber-50 border-amber-200',
    iconColor: 'text-amber-600',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
  },
]

export default function CategoryCards() {
  const navigate = useNavigate()

  return (
    <section className="section bg-cream-100">
      <div className="container-main">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-800">
            We cover the gear that matters most.
          </h2>
        </div>

        {/* Stack on mobile, 3-across on larger screens */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => navigate(`/find/${cat.slug}`)}
              className={`
                group card border p-6 text-left
                hover:shadow-md hover:-translate-y-0.5
                active:scale-95 transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-700
                ${cat.color}
              `}
            >
              {/* Icon */}
              <div className={`mb-4 ${cat.iconColor}`}>
                {cat.icon}
              </div>

              {/* Label */}
              <h3 className="font-serif text-lg font-semibold text-stone-800 mb-1 group-hover:text-navy-700 transition-colors">
                {cat.label}
              </h3>

              {/* Tagline */}
              <p className="text-sm text-stone-500 leading-snug">
                {cat.tagline}
              </p>

              {/* Arrow — revealed on hover */}
              <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${cat.iconColor} opacity-0 group-hover:opacity-100 transition-opacity`}>
                Explore
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* Link to all categories */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/find/strollers')}
            className="inline-flex items-center gap-1.5 text-navy-700 font-medium text-sm
                       hover:text-navy-900 transition-colors"
          >
            Explore All Categories
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
