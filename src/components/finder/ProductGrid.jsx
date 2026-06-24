import ProductCard from './ProductCard'

/**
 * ProductGrid.jsx
 *
 * Renders filtered product cards in a responsive grid.
 * For strollers, groups cards under subcategory headings.
 * Shows a demo-service banner and MSRP disclaimer on every view.
 */

// Display labels for stroller subcategories (curated collection)
const SUBCATEGORY_LABELS = {
  'full-size': 'Full-Size Premium',
  'compact':   'Compact & Travel',
  'specialty': 'Specialty',
  'value':     'Value-Tier Comparison',
}

// Order in which subcategory sections appear
const SUBCATEGORY_ORDER = ['full-size', 'compact', 'specialty', 'value']

export default function ProductGrid({ products, selectedIds, onToggleSelect, category }) {
  // ── Empty state ────────────────────────────────────────────────
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg className="w-16 h-16 text-stone-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <h3 className="font-serif text-xl text-stone-500 mb-2">No matches yet</h3>
        <p className="text-stone-400 text-sm max-w-xs">
          Try broadening your filters — especially budget or lifestyle.
        </p>
      </div>
    )
  }

  // ── Demo service banner ────────────────────────────────────────
  const banner = (
    <div className="mb-4 p-4 bg-sage-50 border border-sage-200 rounded-xl text-sm text-stone-700 leading-snug">
      <span className="font-semibold text-sage-700">All products are available for hands-on demo at your home.</span>
      {' '}CPST-certified car seat installation and manufacturer registration are included in every session.
    </div>
  )

  // ── Why this curation ──────────────────────────────────────────
  const curationNote = (
    <div className="mb-6 p-4 bg-cream-100 border border-cream-200 rounded-xl text-sm text-stone-600 leading-relaxed">
      <span className="font-semibold text-stone-700">Why this selection?</span>
      {' '}We focus on premium-tier models within each premium brand because these are the products
      that benefit most from expert fit guidance. Mass retailers carry some of these brands but
      typically only the entry-level options. Our curation reflects what actually works best in real
      homes and real vehicles — based on what our CPST-certified consultants install most often and
      observe families using long-term.
    </div>
  )

  // ── MSRP disclaimer + affiliate disclosure ─────────────────────
  const disclaimer = (
    <div className="mt-6 space-y-1 text-center">
      <p className="text-xs text-stone-400">
        Prices shown are approximate MSRP. Contact us for current pricing.
      </p>
      <p className="text-xs text-stone-400">
        We earn commissions when you purchase through our recommended retailers,
        at no additional cost to you.
      </p>
    </div>
  )

  // ── Strollers: group by subcategory ───────────────────────────
  if (category === 'strollers') {
    // Bucket products into their subcategory groups
    const groups = {}
    products.forEach((p) => {
      const sub = p.subcategory || 'other'
      if (!groups[sub]) groups[sub] = []
      groups[sub].push(p)
    })

    // Build ordered list of sections that actually have products
    const sections = SUBCATEGORY_ORDER
      .filter((sub) => groups[sub] && groups[sub].length > 0)
      .map((sub) => ({ sub, label: SUBCATEGORY_LABELS[sub] || sub, items: groups[sub] }))

    // Handle any products without a recognised subcategory
    if (groups.other && groups.other.length > 0) {
      sections.push({ sub: 'other', label: 'Other', items: groups.other })
    }

    return (
      <div>
        {banner}
        {curationNote}
        {sections.map(({ sub, label, items }) => (
          <div key={sub} className="mb-10">
            {/* Subcategory heading */}
            <h2 className="font-serif text-xl font-semibold text-stone-700 mb-4 pb-2 border-b border-stone-200">
              {label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={selectedIds.includes(product.id)}
                  onToggleSelect={onToggleSelect}
                />
              ))}
            </div>
          </div>
        ))}
        {disclaimer}
      </div>
    )
  }

  // ── All other categories: flat grid ───────────────────────────
  return (
    <div>
      {banner}
      {curationNote}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isSelected={selectedIds.includes(product.id)}
            onToggleSelect={onToggleSelect}
          />
        ))}
      </div>
      {disclaimer}
    </div>
  )
}
