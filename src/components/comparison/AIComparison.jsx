import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * AIComparison.jsx
 *
 * Calls the /api/compare serverless endpoint with the selected products
 * and filter preferences, then renders the AI's expert comparison.
 */
export default function AIComparison({ products, filters, category }) {
  const [comparison, setComparison]   = useState('')
  const [loading,    setLoading]      = useState(false)
  const [error,      setError]        = useState('')
  const [hasRun,     setHasRun]       = useState(false)
  const navigate = useNavigate()

  async function runComparison() {
    setLoading(true)
    setError('')
    setComparison('')

    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products, filters, category }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Server error: ${res.status}`)
      }

      const data = await res.json()
      setComparison(data.comparison)
      setHasRun(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── Idle state: prompt to run ──
  if (!hasRun && !loading) {
    return (
      <div className="card p-8 text-center">
        {/* AI badge */}
        <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 text-sm font-medium
                        px-4 py-1.5 rounded-full border border-navy-200 mb-5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          </svg>
          AI Gear Expert
        </div>

        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-3">
          Ready to compare {products.length} options?
        </h2>

        {/* Selected products mini list */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {products.map((p) => (
            <span key={p.id} className="tag">
              {p.name}
            </span>
          ))}
        </div>

        <p className="text-stone-500 text-sm mb-6 max-w-md mx-auto">
          Our AI expert will explain the real tradeoffs based on your lifestyle,
          budget, and priorities — and give you a clear recommendation.
        </p>

        <button
          onClick={runComparison}
          className="btn-primary text-base px-8 py-3.5 mx-auto"
        >
          Get My Recommendation
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </button>
      </div>
    )
  }

  // ── Loading state ──
  if (loading) {
    return (
      <div className="card p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center animate-pulse">
            <svg className="w-5 h-5 text-navy-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </div>
          <div>
            <p className="font-medium text-stone-800">Analyzing your options…</p>
            <p className="text-sm text-stone-400">This usually takes 5–10 seconds</p>
          </div>
        </div>
        {/* Skeleton lines */}
        <div className="space-y-3">
          {[100, 90, 95, 80, 70].map((w, i) => (
            <div
              key={i}
              className="h-4 bg-cream-200 rounded-full animate-pulse"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
    )
  }

  // ── Error state ──
  if (error) {
    return (
      <div className="card p-8 border-red-100">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-red-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <div>
            <p className="font-medium text-stone-800 mb-1">Couldn't load comparison</p>
            <p className="text-sm text-stone-500 mb-4">{error}</p>
            <button onClick={runComparison} className="btn-secondary text-sm px-4 py-2">
              Try again
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── Results state ──
  return (
    <div className="space-y-6">
      {/* Comparison card */}
      <div className="card p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </div>
          <div>
            <p className="font-medium text-stone-800 text-sm">Baby Gear Expert</p>
            <p className="text-xs text-stone-400">Powered by Claude AI</p>
          </div>
        </div>

        {/* Render the AI response — split by newlines for paragraphs */}
        <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed space-y-4">
          {comparison.split('\n\n').map((para, i) => {
            // Bold lines that start with ** markers
            if (para.startsWith('**') || para.startsWith('# ') || para.startsWith('## ')) {
              const clean = para.replace(/^#+\s*/, '').replace(/\*\*/g, '')
              return (
                <h3 key={i} className="font-serif text-xl font-semibold text-stone-800 mt-6">
                  {clean}
                </h3>
              )
            }
            return (
              <p key={i} className="text-stone-600">
                {/* Inline bold */}
                {para.split(/(\*\*[^*]+\*\*)/).map((chunk, j) =>
                  chunk.startsWith('**') ? (
                    <strong key={j} className="font-semibold text-stone-800">
                      {chunk.slice(2, -2)}
                    </strong>
                  ) : chunk
                )}
              </p>
            )
          })}
        </div>

        {/* Re-run button */}
        <div className="mt-6 pt-5 border-t border-cream-200 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-stone-400">
            This recommendation is based on your stated filters and the products you selected.
          </p>
          <button
            onClick={runComparison}
            className="text-xs text-stone-400 hover:text-navy-700 transition-colors underline"
          >
            Re-run comparison
          </button>
        </div>
      </div>

      {/* ── Book a Demo CTA ── */}
      <div className="card bg-navy-700 border-navy-700 p-6 sm:p-8 text-white">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-2">
              Want to try before you buy?
            </h3>
            <p className="text-navy-200 text-sm sm:text-base leading-relaxed max-w-md">
              We'll bring these exact products to your home so you can test them
              in your real space — your car, your hallways, your lifestyle.
            </p>
          </div>
          <button
            onClick={() => navigate('/book')}
            className="shrink-0 bg-sand-400 text-navy-900 font-semibold px-6 py-3 rounded-full
                       hover:bg-sand-300 transition-colors whitespace-nowrap"
          >
            Book an In-Home Demo →
          </button>
        </div>
      </div>
    </div>
  )
}
