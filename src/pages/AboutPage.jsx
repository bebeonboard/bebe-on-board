import { useNavigate } from 'react-router-dom'
import AboutContent from '../components/about/AboutContent'

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <main>
      {/* ── Page header ── */}
      <section className="bg-cream-100 section border-b border-cream-200">
        <div className="container-main">
          <span className="tag mb-4 inline-block">About bebé on board</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-4 max-w-2xl leading-tight">
            We believe the best place to find your perfect baby gear isn't a store.
            It's your home.
          </h1>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="section">
        <div className="container-main">
          <AboutContent />
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="bg-navy-700 section">
        <div className="container-main text-center text-white">
          <h2 className="font-serif text-3xl font-semibold mb-3">
            Ready to find the right gear?
          </h2>
          <p className="text-navy-200 mb-6 max-w-md mx-auto">
            Start with our gear finder, or book an in-home demo and let us come to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/find/strollers')}
              className="bg-white text-navy-700 font-semibold px-6 py-3 rounded-full
                         hover:bg-navy-50 transition-colors"
            >
              Explore Gear
            </button>
            <button
              onClick={() => navigate('/book')}
              className="border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-full
                         hover:bg-white/10 transition-colors"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
