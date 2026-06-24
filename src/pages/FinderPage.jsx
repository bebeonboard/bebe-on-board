import { useState, useMemo, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

import FilterPanel  from '../components/finder/FilterPanel'
import ProductGrid  from '../components/finder/ProductGrid'
import AIComparison from '../components/comparison/AIComparison'

import { filterProducts, categoryLabel } from '../utils/filterProducts'
import allProducts from '../data/products.json'

// ── Default (empty) filter state ─────────────────────────────────
const DEFAULT_FILTERS = {
  budget:             'any',
  lifestyle:          'any',
  storage:            'any',
  easeOfUse:          'any',
  // strollers
  carSeatCompatible:  'any',
  numChildren:        'any',
  ageRange:           'any',
  // car-seats
  seatType:           'any',
  installMethod:      'any',
  // carriers
  carryPosition:      'any',
  carrierStyle:       'any',
}

export default function FinderPage() {
  const { category } = useParams()

  const [filters,         setFilters]         = useState(DEFAULT_FILTERS)
  const [selectedProducts, setSelectedProducts] = useState([]) // products chosen for comparison
  const [showComparison,  setShowComparison]  = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const comparisonRef = useRef(null)

  // Reset selections when category changes
  useEffect(() => {
    setSelectedProducts([])
    setShowComparison(false)
    setFilters(DEFAULT_FILTERS)
  }, [category])

  // Scroll to comparison panel when it opens
  useEffect(() => {
    if (showComparison && comparisonRef.current) {
      comparisonRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [showComparison])

  // Filtered products — recomputes only when filters or category changes
  const filteredProducts = useMemo(
    () => filterProducts(allProducts, category, filters),
    [category, filters]
  )

  // ── Filter handlers ────────────────────────────────────────────
  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
    // Reset comparison when filters change
    setShowComparison(false)
  }

  function handleReset() {
    setFilters(DEFAULT_FILTERS)
    setSelectedProducts([])
    setShowComparison(false)
  }

  function handleToggleSelect(product) {
    setSelectedProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id)
      if (exists) return prev.filter((p) => p.id !== product.id)
      if (prev.length >= 4) return prev // cap at 4 products for comparison
      return [...prev, product]
    })
    setShowComparison(false)
  }

  // ── Validate category ──────────────────────────────────────────
  // Travel cribs are Phase 3 (Year 2). All other unknown slugs → generic 404.
  const validCategories = ['strollers', 'car-seats', 'carriers']
  if (!validCategories.includes(category)) {
    const isTravelCribs = category === 'travel-cribs'
    return (
      <main className="container-main section text-center">
        {isTravelCribs ? (
          <>
            <span className="tag mb-4 inline-block">Coming in Year 2</span>
            <h1 className="font-serif text-3xl text-stone-700 mb-4">
              Travel Cribs — Phase 3
            </h1>
            <p className="text-stone-500 mb-2 max-w-md mx-auto">
              Travel crib demos are on the roadmap and will be introduced as part of our
              Year 2 expansion. In the meantime, explore our three launch categories below.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-3xl text-stone-700 mb-4">Category not found</h1>
            <p className="text-stone-500 mb-2">Try one of the categories below.</p>
          </>
        )}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {validCategories.map((c) => (
            <Link key={c} to={`/find/${c}`} className="btn-secondary text-sm px-4 py-2">
              {categoryLabel(c)}
            </Link>
          ))}
        </div>
      </main>
    )
  }

  return (
    <main className="container-main py-8">

      {/* ── Breadcrumb ── */}
      <nav className="text-sm text-stone-400 mb-6 flex items-center gap-1.5">
        <Link to="/" className="hover:text-navy-700 transition-colors">Home</Link>
        <span>›</span>
        <span className="text-stone-600 font-medium">{categoryLabel(category)}</span>
      </nav>

      {/* ── Page header ── */}
      <div className="mb-6">
        <h1 className="font-serif text-3xl sm:text-4xl text-stone-800 font-semibold mb-2">
          Find your perfect gear in minutes.
        </h1>
        <p className="text-stone-500 max-w-xl">
          Answer a few questions about your family and lifestyle. Our AI-powered tool will do
          the rest — giving you a personalized shortlist with plain-English explanations of
          the tradeoffs.
        </p>
      </div>

      {/* ── Mobile filter toggle ── */}
      <button
        onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
        className="lg:hidden flex items-center gap-2 mb-4 text-sm font-medium text-stone-600
                   bg-white border border-stone-200 rounded-xl px-4 py-2.5 hover:border-navy-300 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
        </svg>
        {mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
        {/* Active filter count badge */}
        {Object.values(filters).filter((v) => v !== 'any').length > 0 && (
          <span className="ml-1 bg-navy-700 text-white text-xs rounded-full w-5 h-5
                           flex items-center justify-center">
            {Object.values(filters).filter((v) => v !== 'any').length}
          </span>
        )}
      </button>

      <div className="flex gap-6 items-start">

        {/* ── Filter panel — hidden on mobile unless toggled ── */}
        <div className={`
          lg:block lg:w-64 xl:w-72 shrink-0
          ${mobileFiltersOpen ? 'block w-full mb-4' : 'hidden'}
        `}>
          <FilterPanel
            category={category}
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
          />
        </div>

        {/* ── Right column: results + comparison ── */}
        <div className="flex-1 min-w-0">

          {/* Results header */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <p className="text-sm text-stone-500">
              {filteredProducts.length === 0
                ? 'No products match your filters'
                : `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`
              }
            </p>

            {/* Compare button — visible when ≥2 products are selected */}
            {selectedProducts.length >= 2 && (
              <button
                onClick={() => setShowComparison(true)}
                className="btn-primary text-sm px-5 py-2"
              >
                Compare {selectedProducts.length} Options →
              </button>
            )}
          </div>

          {/* Selection strip */}
          {selectedProducts.length > 0 && !showComparison && (
            <div className="flex items-center gap-2 flex-wrap mb-4 p-3 bg-navy-50 rounded-xl border border-navy-100">
              <span className="text-xs font-medium text-navy-600">Selected:</span>
              {selectedProducts.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1 tag cursor-pointer hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-colors"
                  onClick={() => handleToggleSelect(p)}
                  title="Click to remove"
                >
                  {p.name}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </span>
              ))}
              {selectedProducts.length < 2 && (
                <span className="text-xs text-stone-400">Select one more to compare</span>
              )}
            </div>
          )}

          {/* Product grid */}
          <ProductGrid
            products={filteredProducts}
            selectedIds={selectedProducts.map((p) => p.id)}
            onToggleSelect={handleToggleSelect}
            category={category}
          />

          {/* AI Comparison panel — appears below products when triggered */}
          {showComparison && (
            <div ref={comparisonRef} className="mt-8">
              <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-4">
                Your Personalized Comparison
              </h2>
              <AIComparison
                products={selectedProducts}
                filters={filters}
                category={category}
              />

              {/* Below-tool CTA */}
              <div className="mt-8 p-6 bg-cream-100 border border-cream-200 rounded-2xl text-center">
                <p className="text-stone-600 mb-3">
                  Love what you see? Book an in-home demo to try your top picks in person.
                </p>
                <Link to="/book" className="btn-primary text-sm inline-flex">
                  Book Your Demo →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
