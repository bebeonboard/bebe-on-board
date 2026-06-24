/**
 * filterProducts.js
 *
 * Pure function — takes the full product list, the active category,
 * and the current filter state, and returns a filtered + sorted array.
 *
 * Because it's a plain function (no React), it's easy to unit-test
 * and easy to swap in new logic later.
 */

// Maps the UI filter value to one or more tags that qualify a product.
// A product passes a filter if ANY of its tags match ANY of the allowed tags.
const PRICE_TAG_MAP = {
  'under-100':  ['under-100', 'budget'],
  '100-300':    ['100-300', 'budget-mid', 'budget'],
  '300-500':    ['300-500', 'budget-mid'],
  '500-plus':   ['500-plus', 'premium'],
}

const LIFESTYLE_TAG_MAP = {
  urban:    ['urban'],
  suburban: ['suburban'],
  active:   ['active'],
}

const STORAGE_TAG_MAP = {
  compact:  ['compact'],
  standard: ['standard'],
  any:      null, // null means "no restriction" — match everything
}

const EASE_TAG_MAP = {
  'very-important': ['very-easy'],
  somewhat:         ['very-easy', 'somewhat-easy'],
  'not-priority':   null, // match everything
}

/**
 * Returns true if a product has at least one tag from the allowed set.
 * Returns true if allowedTags is null (meaning "no restriction").
 */
function tagMatch(productTags, allowedTags) {
  if (!allowedTags) return true
  return allowedTags.some((t) => productTags.includes(t))
}

/**
 * Category-specific filter logic.
 * Each handler receives (product, filters) and returns true/false.
 */
const CATEGORY_FILTERS = {
  strollers(product, filters) {
    const tags = product.tags

    // Car seat compatibility
    if (filters.carSeatCompatible === 'yes' && !tags.includes('car-seat-compatible')) {
      return false
    }

    // Number of children
    if (filters.numChildren === 'double' && !tags.includes('double')) {
      return false
    }

    // Age range
    if (filters.ageRange === 'newborn' && !tags.includes('newborn')) {
      return false
    }

    return true
  },

  'car-seats'(product, filters) {
    const tags = product.tags

    // Seat type
    if (filters.seatType && filters.seatType !== 'any') {
      const typeMap = {
        'infant-only':  ['infant-only'],
        convertible:    ['convertible'],
        'all-in-one':   ['all-in-one'],
      }
      if (!tagMatch(tags, typeMap[filters.seatType])) return false
    }

    // Install preference
    if (filters.installMethod === 'latch-only' && !tags.includes('latch')) {
      return false
    }
    if (filters.installMethod === 'seatbelt-only' && !tags.includes('seatbelt')) {
      return false
    }

    return true
  },

  carriers(product, filters) {
    const tags = product.tags

    // Carry position
    if (filters.carryPosition && filters.carryPosition !== 'any') {
      const posMap = {
        front: ['front'],
        back:  ['back'],
        hip:   ['hip'],
      }
      if (!tagMatch(tags, posMap[filters.carryPosition])) return false
    }

    // Carrier style
    if (filters.carrierStyle && filters.carrierStyle !== 'any') {
      const styleMap = {
        structured:  ['structured'],
        wrap:        ['wrap'],
        'ring-sling': ['ring-sling'],
      }
      if (!tagMatch(tags, styleMap[filters.carrierStyle])) return false
    }

    return true
  },

}

/**
 * Main exported function.
 *
 * @param {Array}  products  - The full products array from products.json
 * @param {string} category  - Active category slug (e.g. "strollers")
 * @param {Object} filters   - Current filter state from FilterPanel
 * @returns {Array}          - Filtered products, up to 6
 */
export function filterProducts(products, category, filters) {
  return products
    .filter((p) => {
      // Must be in the right category
      if (p.category !== category) return false

      // Universal: price range
      if (filters.budget && filters.budget !== 'any') {
        if (!tagMatch(p.tags, PRICE_TAG_MAP[filters.budget])) {
          // Fallback: also check raw price
          const price = p.price
          if (filters.budget === 'under-100'  && price >= 100) return false
          if (filters.budget === '100-300'    && (price < 100 || price > 300)) return false
          if (filters.budget === '300-500'    && (price < 300 || price > 500)) return false
          if (filters.budget === '500-plus'   && price < 500) return false
        }
      }

      // Universal: lifestyle
      if (filters.lifestyle && filters.lifestyle !== 'any') {
        if (!tagMatch(p.tags, LIFESTYLE_TAG_MAP[filters.lifestyle])) return false
      }

      // Universal: storage / portability
      if (filters.storage && filters.storage !== 'any') {
        if (!tagMatch(p.tags, STORAGE_TAG_MAP[filters.storage])) return false
      }

      // Universal: ease of use
      if (filters.easeOfUse && filters.easeOfUse !== 'any') {
        if (!tagMatch(p.tags, EASE_TAG_MAP[filters.easeOfUse])) return false
      }

      // Category-specific
      const categoryFilter = CATEGORY_FILTERS[category]
      if (categoryFilter && !categoryFilter(p, filters)) return false

      return true
    })
    .slice(0, 24) // show up to full demo lineup
}

/**
 * Returns a human-readable label for the active category slug.
 */
export function categoryLabel(slug) {
  const map = {
    strollers:   'Strollers',
    'car-seats': 'Car Seats',
    carriers:    'Baby Carriers',
  }
  return map[slug] || slug
}
