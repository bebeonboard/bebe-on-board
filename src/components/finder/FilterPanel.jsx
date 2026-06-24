/**
 * FilterPanel.jsx
 *
 * Renders universal filters (budget, lifestyle, storage, ease-of-use)
 * plus category-specific filters.  All state lives in the parent
 * (FinderPage) and flows down via props.
 */

// ── Reusable radio group ────────────────────────────────────────
function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <fieldset className="mb-5">
      <legend className="text-sm font-semibold text-stone-700 mb-2">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`
              cursor-pointer px-3 py-1.5 rounded-full border text-sm font-medium
              transition-all duration-100 select-none
              ${value === opt.value
                ? 'bg-navy-700 text-white border-navy-700'
                : 'bg-white text-stone-600 border-stone-200 hover:border-navy-300 hover:text-navy-700'
              }
            `}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// ── Category-specific filter blocks ────────────────────────────
function StrollerFilters({ filters, onChange }) {
  return (
    <>
      <RadioGroup
        label="Does it need to attach to a car seat?"
        name="carSeatCompatible"
        value={filters.carSeatCompatible || 'any'}
        onChange={(v) => onChange('carSeatCompatible', v)}
        options={[
          { value: 'any', label: 'Any' },
          { value: 'yes', label: 'Yes please' },
          { value: 'no',  label: 'Not needed' },
        ]}
      />
      <RadioGroup
        label="How many children will use it?"
        name="numChildren"
        value={filters.numChildren || 'any'}
        onChange={(v) => onChange('numChildren', v)}
        options={[
          { value: 'any',    label: 'Any' },
          { value: 'single', label: 'Single' },
          { value: 'double', label: 'Double / twins' },
        ]}
      />
      <RadioGroup
        label="How old is your child?"
        name="ageRange"
        value={filters.ageRange || 'any'}
        onChange={(v) => onChange('ageRange', v)}
        options={[
          { value: 'any',     label: 'Any' },
          { value: 'newborn', label: 'Newborn' },
          { value: 'older',   label: '6 months+' },
        ]}
      />
    </>
  )
}

function CarSeatFilters({ filters, onChange }) {
  return (
    <>
      <RadioGroup
        label="What type of seat are you looking for?"
        name="seatType"
        value={filters.seatType || 'any'}
        onChange={(v) => onChange('seatType', v)}
        options={[
          { value: 'any',         label: 'Any' },
          { value: 'infant-only', label: 'Infant-only' },
          { value: 'convertible', label: 'Convertible' },
          { value: 'all-in-one',  label: 'All-in-one' },
        ]}
      />
      <RadioGroup
        label="Do you have an installation preference?"
        name="installMethod"
        value={filters.installMethod || 'any'}
        onChange={(v) => onChange('installMethod', v)}
        options={[
          { value: 'any',           label: 'Any' },
          { value: 'latch-only',    label: 'LATCH preferred' },
          { value: 'seatbelt-only', label: 'Seatbelt preferred' },
        ]}
      />
    </>
  )
}

function CarrierFilters({ filters, onChange }) {
  return (
    <>
      <RadioGroup
        label="Where would you like to carry your baby?"
        name="carryPosition"
        value={filters.carryPosition || 'any'}
        onChange={(v) => onChange('carryPosition', v)}
        options={[
          { value: 'any',   label: 'Any' },
          { value: 'front', label: 'Front' },
          { value: 'back',  label: 'Back' },
          { value: 'hip',   label: 'Hip' },
        ]}
      />
      <RadioGroup
        label="Do you have a style in mind?"
        name="carrierStyle"
        value={filters.carrierStyle || 'any'}
        onChange={(v) => onChange('carrierStyle', v)}
        options={[
          { value: 'any',         label: 'Any' },
          { value: 'structured',  label: 'Structured' },
          { value: 'wrap',        label: 'Wrap' },
          { value: 'ring-sling',  label: 'Ring sling' },
        ]}
      />
    </>
  )
}

// TravelCribFilters — Phase 3 (Year 2) reintroduction
// function TravelCribFilters({ filters, onChange }) { ... }

const CATEGORY_FILTERS_MAP = {
  strollers:   StrollerFilters,
  'car-seats': CarSeatFilters,
  carriers:    CarrierFilters,
  // 'travel-cribs': TravelCribFilters — Phase 3 (Year 2)
}

// ── Main FilterPanel component ──────────────────────────────────
export default function FilterPanel({ category, filters, onChange, onReset }) {
  const CategorySpecificFilters = CATEGORY_FILTERS_MAP[category]

  return (
    <aside className="card p-5 lg:p-6">
      {/* Panel header */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-serif text-lg font-semibold text-stone-800">
            Tell us about your family
          </h2>
          <button
            onClick={onReset}
            className="text-xs text-stone-400 hover:text-navy-700 transition-colors underline shrink-0"
          >
            Start over
          </button>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed">
          Answer a few questions and we'll narrow it down to your best matches.
        </p>
      </div>

      {/* ── Universal filters ── */}
      <RadioGroup
        label="What's your budget?"
        name="budget"
        value={filters.budget || 'any'}
        onChange={(v) => onChange('budget', v)}
        options={[
          { value: 'any',      label: 'Any' },
          { value: 'under-100', label: 'Under $100' },
          { value: '100-300',  label: '$100–$300' },
          { value: '300-500',  label: '$300–$500' },
          { value: '500-plus', label: '$500+' },
        ]}
      />

      <RadioGroup
        label="How would you describe your lifestyle?"
        name="lifestyle"
        value={filters.lifestyle || 'any'}
        onChange={(v) => onChange('lifestyle', v)}
        options={[
          { value: 'any',      label: 'Any' },
          { value: 'urban',    label: '🌆 Urban' },
          { value: 'suburban', label: '🏡 Suburban' },
          { value: 'active',   label: '🥾 Active' },
        ]}
      />

      <RadioGroup
        label="How important is portability?"
        name="storage"
        value={filters.storage || 'any'}
        onChange={(v) => onChange('storage', v)}
        options={[
          { value: 'any',      label: 'Any' },
          { value: 'compact',  label: 'Compact a must' },
          { value: 'standard', label: 'Standard OK' },
        ]}
      />

      <RadioGroup
        label="How important is ease of use?"
        name="easeOfUse"
        value={filters.easeOfUse || 'any'}
        onChange={(v) => onChange('easeOfUse', v)}
        options={[
          { value: 'any',           label: 'Any' },
          { value: 'very-important', label: 'Very important' },
          { value: 'somewhat',      label: 'Somewhat' },
          { value: 'not-priority',  label: 'Not a priority' },
        ]}
      />

      {/* Divider */}
      <div className="border-t border-cream-200 my-4" />

      {/* ── Category-specific filters ── */}
      {CategorySpecificFilters && (
        <CategorySpecificFilters filters={filters} onChange={onChange} />
      )}
    </aside>
  )
}
