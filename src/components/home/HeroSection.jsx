import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden bg-cream-100">
      {/* Decorative background blobs — navy tint */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #1b2e4b 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-16 w-72 h-72 rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #1b2e4b 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-main section relative">
        <div className="max-w-2xl">
          {/* Eyebrow tag */}
          <span className="tag mb-4 inline-block">Baby gear made simple</span>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-stone-800 leading-tight mb-6">
            Try it at home.
            <br />
            <span className="text-sage-400 italic font-light">Love it from day one.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-stone-600 leading-relaxed mb-8 max-w-xl">
            A carefully curated premium selection of strollers, car seats, and carriers —
            demonstrated in your home, installed in your car, fit to your baby.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/book')}
              className="btn-primary text-base px-8 py-3.5"
            >
              Book Your Demo
            </button>
            <button
              onClick={() => navigate('/find/strollers')}
              className="btn-secondary text-base px-8 py-3.5"
            >
              Explore Gear
            </button>
          </div>

          {/* Trust signals row */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-500">
            {[
              'Expert guidance, in your home',
              'No sales pressure — ever',
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-sage-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
