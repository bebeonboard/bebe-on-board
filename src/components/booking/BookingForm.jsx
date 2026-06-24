import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

/**
 * BookingForm.jsx
 *
 * Collects all booking details and submits via EmailJS.
 * To wire up EmailJS:
 *   1. Create a free account at emailjs.com
 *   2. Add a service (Gmail, Outlook, etc.)
 *   3. Create an email template — map the variables below
 *   4. Add your IDs to .env:
 *        VITE_EMAILJS_SERVICE_ID=service_xxx
 *        VITE_EMAILJS_TEMPLATE_ID=template_xxx
 *        VITE_EMAILJS_PUBLIC_KEY=xxx
 */

const GEAR_CATEGORIES = [
  { id: 'strollers',  label: 'Strollers' },
  { id: 'car-seats',  label: 'Car Seats' },
  { id: 'carriers',   label: 'Baby Carriers' },
  // Travel Cribs — Phase 3 (Year 2) reintroduction
]

const INITIAL_STATE = {
  firstName:       '',
  lastName:        '',
  email:           '',
  phone:           '',
  zip:             '',
  categories:      [],
  preferredTime:   '',
  preferredDay:    '',
  hearAboutUs:     '',
  notes:           '',
}

export default function BookingForm({ formRef }) {
  const [form,        setForm]        = useState(INITIAL_STATE)
  const [submitting,  setSubmitting]  = useState(false)
  const [submitted,   setSubmitted]   = useState(false)
  const [error,       setError]       = useState('')

  // Helper: update a single text/select field
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Helper: toggle a category checkbox
  function handleCategoryToggle(id) {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter((c) => c !== id)
        : [...prev.categories, id],
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    // Build the template parameters — must match your EmailJS template variables
    const templateParams = {
      from_name:        `${form.firstName} ${form.lastName}`,
      from_email:       form.email,
      phone:            form.phone,
      zip:              form.zip,
      categories:       form.categories.join(', ') || 'Not specified',
      preferred_time:   form.preferredTime || 'Not specified',
      preferred_day:    form.preferredDay  || 'Not specified',
      hear_about_us:    form.hearAboutUs   || 'Not specified',
      notes:            form.notes         || 'None',
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setSubmitted(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError(
        'There was a problem sending your request. Please try again, or email us directly at hello@bebeonboard.com'
      )
    } finally {
      setSubmitting(false)
    }
  }

  // ── Success state ──
  if (submitted) {
    return (
      <div className="card p-8 text-center">
        <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-sage-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-3">
          You're all set!
        </h2>
        <p className="text-stone-500 leading-relaxed max-w-sm mx-auto">
          Thanks, <strong>{form.firstName}</strong>! We'll reach out within 24 hours
          to confirm your appointment and arrange the details.
        </p>
        <p className="text-sm text-stone-400 mt-4">
          Check your inbox — a confirmation has been sent to {form.email}.
        </p>
      </div>
    )
  }

  // ── Form ──
  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="card p-6 sm:p-8 space-y-6"
    >
      <h2 className="font-serif text-2xl font-semibold text-stone-800">
        Book your demo
      </h2>

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="First name" required>
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="Jamie"
            required
          />
        </FormField>
        <FormField label="Last name" required>
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Garcia"
            required
          />
        </FormField>
      </div>

      {/* Contact row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Email address" required>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </FormField>
        <FormField label="Phone number" required>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="(555) 000-0000"
            required
          />
        </FormField>
      </div>

      {/* Zip */}
      <FormField
        label="Zip code"
        hint="We'll confirm we serve your area."
        required
      >
        <input
          type="text"
          name="zip"
          value={form.zip}
          onChange={handleChange}
          placeholder="10001"
          maxLength={10}
          required
        />
      </FormField>

      {/* Gear categories */}
      <fieldset>
        <legend className="block text-sm font-medium text-stone-700 mb-2">
          Gear I want to demo <span className="text-red-400">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {GEAR_CATEGORIES.map(({ id, label }) => {
            const checked = form.categories.includes(id)
            return (
              <label
                key={id}
                className={`
                  cursor-pointer px-4 py-2 rounded-full border text-sm font-medium
                  transition-all duration-100 select-none
                  ${checked
                    ? 'bg-sage-400 text-white border-sage-400'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-sage-300'
                  }
                `}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleCategoryToggle(id)}
                  className="sr-only"
                />
                {label}
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Scheduling preferences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Preferred time">
          <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
            <option value="">Any time</option>
            <option value="morning">Morning (8am–12pm)</option>
            <option value="afternoon">Afternoon (12pm–5pm)</option>
            <option value="evening">Evening (5pm–8pm)</option>
          </select>
        </FormField>
        <FormField label="Preferred day">
          <select name="preferredDay" value={form.preferredDay} onChange={handleChange}>
            <option value="">Any day</option>
            <option value="weekday">Weekdays</option>
            <option value="weekend">Weekends</option>
          </select>
        </FormField>
      </div>

      {/* How did you hear about us */}
      <FormField label="How did you hear about us?">
        <select name="hearAboutUs" value={form.hearAboutUs} onChange={handleChange}>
          <option value="">Select one</option>
          <option value="instagram">Instagram</option>
          <option value="google">Google search</option>
          <option value="friend">Friend or family</option>
          <option value="facebook">Facebook</option>
          <option value="pediatrician">Pediatrician / OB</option>
          <option value="other">Other</option>
        </select>
      </FormField>

      {/* Notes */}
      <FormField label="Questions or notes">
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Any questions, special requests, or things we should know before your visit…"
        />
      </FormField>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full text-base py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? 'Sending…' : 'Request My Demo'}
      </button>

      <p className="text-xs text-stone-400 text-center">
        We'll reach out within 24 hours to confirm your appointment.
        No spam, ever.
      </p>
    </form>
  )
}

// ── Small wrapper for consistent input styling ──────────────────
function FormField({ label, hint, required, children }) {
  // Clone the child input/select/textarea and inject shared Tailwind classes
  const inputClass =
    `mt-1 block w-full rounded-xl border border-stone-200 bg-white
     px-3.5 py-2.5 text-sm text-stone-800 placeholder:text-stone-300
     focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent
     transition-shadow`

  const styledChild = Object.assign({}, children, {
    props: { ...children.props, className: inputClass },
  })

  return (
    <div>
      <label className="block text-sm font-medium text-stone-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {hint && <p className="text-xs text-stone-400 mt-0.5">{hint}</p>}
      {styledChild}
    </div>
  )
}
