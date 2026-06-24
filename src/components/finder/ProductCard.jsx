import { useState } from 'react'

/**
 * ProductCard.jsx
 *
 * Shows a single product with name, price, best-for blurb,
 * expandable pros/cons, and a toggle to add it to the comparison list.
 */
export default function ProductCard({ product, isSelected, onToggleSelect }) {
  const [prosOpen, setProsOpen] = useState(false)

  const { name, brand, price, priceRange, bestFor, pros, cons } = product

  return (
    <article
      className={`
        card flex flex-col transition-all duration-150
        ${isSelected
          ? 'ring-2 ring-navy-700 shadow-md'
          : 'hover:shadow-md hover:-translate-y-0.5'
        }
      `}
    >
      {/* ── Image placeholder ── */}
      <div className="w-full h-40 bg-cream-200 rounded-t-2xl flex items-center justify-center">
        <div className="text-center text-stone-400">
          <svg className="w-12 h-12 mx-auto mb-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <p className="text-xs">Photo coming soon</p>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Brand + Name */}
        <div className="mb-3">
          <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-0.5">
            {brand}
          </p>
          <h3 className="font-serif text-lg font-semibold text-stone-800 leading-tight">
            {name}
          </h3>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-xl font-semibold text-stone-800">
            ${price.toLocaleString()}
          </span>
          <span className="text-sm text-stone-400">approx.</span>
        </div>

        {/* Description / best-for */}
        <p className="text-sm text-stone-500 leading-relaxed mb-4 flex-1">
          {bestFor}
        </p>

        {/* Pros / Cons accordion — only shown when data exists */}
        {(pros?.length > 0 || cons?.length > 0) && (
          <>
            <button
              onClick={() => setProsOpen(!prosOpen)}
              className="flex items-center justify-between w-full text-sm font-medium text-stone-600
                         hover:text-navy-700 transition-colors mb-2"
              aria-expanded={prosOpen}
            >
              <span>{prosOpen ? 'Hide' : 'Show'} pros & cons</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${prosOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
              </svg>
            </button>

            {prosOpen && (
              <div className="mt-2 space-y-3 text-sm">
                {pros?.length > 0 && (
                  <div>
                    <p className="font-semibold text-sage-600 mb-1.5">✓ Pros</p>
                    <ul className="space-y-1">
                      {pros.map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-stone-600">
                          <span className="text-sage-400 mt-0.5 shrink-0">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {cons?.length > 0 && (
                  <div>
                    <p className="font-semibold text-red-400 mb-1.5">✗ Cons</p>
                    <ul className="space-y-1">
                      {cons.map((c, i) => (
                        <li key={i} className="flex items-start gap-2 text-stone-600">
                          <span className="text-red-300 mt-0.5 shrink-0">•</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* Select / deselect toggle */}
        <button
          onClick={() => onToggleSelect(product)}
          className={`
            mt-4 w-full rounded-xl py-2.5 text-sm font-medium
            transition-all duration-150 border-2
            ${isSelected
              ? 'bg-navy-700 text-white border-navy-700 hover:bg-navy-800'
              : 'bg-white text-navy-700 border-navy-300 hover:bg-navy-50'
            }
          `}
        >
          {isSelected ? '✓ Added to Compare' : '+ Add to Compare'}
        </button>
      </div>
    </article>
  )
}
