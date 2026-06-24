import { useNavigate } from 'react-router-dom'

export default function AboutContent() {
  const navigate = useNavigate()

  return (
    <div className="max-w-2xl mx-auto">

      {/* ── Founder photo placeholder ── */}
      <div className="w-28 h-28 rounded-full bg-cream-200 border-2 border-cream-300
                      flex items-center justify-center mb-8">
        <svg className="w-12 h-12 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
      </div>

      {/* ── Our Story ── */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-5">
          Our story
        </h2>
        <div className="space-y-4 text-stone-600 leading-relaxed">
          <p>
            Our first son was born in spring 2020 — right as the world shut down. Stores closed,
            showrooms went dark, and we did what every new parent did: ordered online and hoped
            for the best.
          </p>
          <p>
            We bought two strollers. Assembled both in our sunroom. Picked one. Re-boxed the
            other and dragged it back to the store.
          </p>
          <p>
            That frustration became bebé on board. Nearly six years, three kids, and a lot of
            gear later — we know what holds up, what disappoints, and what looks great in a
            review but feels wrong in a driveway. Now we bring that knowledge to you.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-cream-200 mb-12" />

      {/* ── Mission pull quote ── */}
      <section className="mb-12">
        <blockquote className="border-l-4 border-sage-400 pl-6 py-2">
          <p className="font-serif text-xl text-stone-700 leading-relaxed italic">
            "To take the hassle of curating and testing baby equipment out of the equation,
            and give busy parents the confidence to choose gear they'll love — tried in their
            own home, on their own terms."
          </p>
        </blockquote>
      </section>

      {/* Divider */}
      <div className="border-t border-cream-200 mb-12" />

      {/* ── Why It Works ── */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-5">
          Why it works
        </h2>
        <div className="space-y-4 text-stone-600 leading-relaxed">
          <p>
            Baby gear is personal. The stroller that's perfect for city sidewalks is a nightmare
            on a suburban trail. The car seat that installs in seconds in one vehicle needs a
            tutorial in another.
          </p>
          <p>
            No review site or showroom can account for your front door, your trunk, or your
            driveway. Only hands-on experience in your actual environment can — and that's
            exactly what we provide.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-cream-200 mb-12" />

      {/* ── Meet Jamie & Erindira ── */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-5">
          Meet Jamie &amp; Erindira
        </h2>
        <div className="space-y-4 text-stone-600 leading-relaxed">
          <p>
            bebé on board is a family business, built by two parents who have spent six years
            buying, testing, and living with baby gear across three kids.
          </p>
          <p>
            Jamie is a Certified Passenger Safety Technician and the boots-on-the-ground half
            of bebé on board — the one who shows up at your door with the gear, the expertise,
            and the honest tradeoffs. Erindira brings deep product research and a parent
            network that has vetted just about everything on the market.
          </p>
          <p>
            Together, they offer something no store can: the combined perspective of two parents
            who have been exactly where you are — and came out the other side with strong opinions.
          </p>
          <p>
            bebé on board serves North Jersey, with plans to expand.
          </p>
        </div>

        {/* CTA button */}
        <button
          onClick={() => navigate('/book')}
          className="mt-6 btn-primary text-sm"
        >
          Book a Session with Jamie →
        </button>
      </section>

      {/* Divider */}
      <div className="border-t border-cream-200 mb-12" />

      {/* ── Contact ── */}
      <section>
        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-4">
          Get in touch
        </h2>
        <p className="text-stone-500 mb-4">
          Questions before booking? We're happy to chat.
        </p>
        <a
          href="mailto:[your business email]"
          className="inline-flex items-center gap-2 text-sage-600 font-medium hover:text-sage-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          {/* TODO: Replace with your actual email */}
          [your business email]
        </a>
        <p className="text-stone-500 text-sm mt-2">Serving North Jersey</p>
        <p className="text-xs text-stone-400 mt-1">We typically respond within one business day.</p>
      </section>

    </div>
  )
}
