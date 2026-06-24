import { useState } from 'react'
import emailjs from '@emailjs/browser'

/**
 * GiftForm.jsx
 *
 * Collects gift inquiry details and submits via EmailJS.
 * Uses a separate EmailJS template from the booking form.
 *
 * Required env var: VITE_EMAILJS_GIFT_TEMPLATE_ID
 * Template variables: gifter_name, gifter_email, recipient_name,
 *   recipient_email, recipient_zip, session_type, gift_occasion, gift_message
 */

// ── Session options (mirrors PricingCard tiers) ──────────────────
const SESSION_TIERS = [
  {
    id:       'essentials',
    label:    'The Essentials Session',
    price:    '$89',
    original: '$109',
    duration: '45 minutes',
    coverage: 'Focused on 1–2 products they\'re comparing',
  },
  {
    id:       'full-travel-system',
    label:    'The Full Travel System',
    price:    '$129',
    original: '$159',
    duration: '75 minutes',
    coverage: 'Complete stroller, car seat & carrier system',
    highlight: true,
  },
]

const INITIAL_STATE = {
  // Who's giving
  gifterFirstName: '',
  gifterLastName:  '',
  gifterEmail:     '',
  // Who's receiving
  recipientFirstName: '',
  recipientLastName:  '',
  recipientEmail:     '',
  recipientZip:       '',
  // Session & extras
  sessionType:  '',   // 'essentials' | 'full-travel-system'
  occasion:     '',   // optional
  giftMessage:  '',   // optional
}

// Required fields for submit-button gate
const REQUIRED_FIELDS = [
  'gifterFirstName', 'gifterLastName', 'gifterEmail',
  'recipientFirstName', 'recipientLastName', 'recipientEmail',
  'recipientZip',
]

export default function GiftForm() {
  const [form,       setForm]       = useState(INITIAL_STATE)
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [error,      setError]      = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function selectSession(id) {
    setForm((prev) => ({ ...prev, sessionType: id }))
  }

  // All required text fields filled AND a session selected
  const isReady =
    REQUIRED_FIELDS.every((f) => form[f].trim() !== '') &&
    form.sessionType !== ''

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isReady) return
    setSubmitting(true)
    setError('')

    const selectedTier = SESSION_TIERS.find((t) => t.id === form.sessionType)

    const templateParams = {
      gifter_name:     `${form.gifterFirstName} ${form.gifterLastName}`,
      gifter_email:    form.gifterEmail,
      recipient_name:  `${form.recipientFirstName} ${form.recipientLastName}`,
      recipient_email: form.recipientEmail,
      recipient_zip:   form.recipientZip,
      session_type:    selectedTier
                         ? `${selectedTier.label} (${selectedTier.price})`
                         : 'Not specified',
      gift_occasion:   form.occasion     || 'Not specified',
      gift_message:    form.giftMessage  || 'None',
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_GIFT_TEMPLATE_ID,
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
          Your gift is on its way.
        </h2>
        <p className="text-stone-500 leading-relaxed max-w-sm mx-auto">
          Thanks, <strong>{form.gifterFirstName}</strong>! We'll reach out within one
          business day to arrange payment and share next steps for{' '}
          <strong>{form.recipientFirstName}</strong>'s session.
        </p>
        <p className="text-sm text-stone-400 mt-4">
          Questions? Email us at{' '}
          <a href="mailto:hello@bebeonboard.com" className="underline hover:text-stone-500">
            hello@bebeonboard.com
          </a>
        </p>
      </div>
    )
  }

  // ── Form ──
  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-8">

      {/* ── Session selector ── */}
      <div>
        <p className="block text-sm font-medium text-stone-700 mb-3">
          Which session would you like to gift?{' '}
          <span className="text-red-400">*</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SESSION_TIERS.map((tier) => {
            const selected = form.sessionType === tier.id
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => selectSession(tier.id)}
                className={`
                  card p-5 text-left transition-all duration-100
                  ${selected
                    ? 'border-navy-300 ring-2 ring-navy-300'
                    : 'border-cream-200 hover:border-sage-300'
                  }
                `}
              >
                {tier.highlight && (
                  <span className="tag mb-2 inline-block text-xs">Most popular</span>
                )}
                <p className="font-serif font-semibold text-stone-800 mb-1">{tier.label}</p>
                <div className="flex items-baseline gap-1.5 mb-1">
                  <span className="text-2xl font-serif font-semibold text-stone-800">
                    {tier.price}
                  </span>
                  <span className="text-stone-400 text-sm line-through">{tier.original}</span>
                </div>
                <p className="text-stone-500 text-xs">{tier.duration} · {tier.coverage}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Your details ── */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-stone-800 mb-4">
          Your details
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Your first name" required>
              <input
                type="text"
                name="gifterFirstName"
                value={form.gifterFirstName}
                onChange={handleChange}
                placeholder="Pat"
                required
              />
            </FormField>
            <FormField label="Your last name" required>
              <input
                type="text"
                name="gifterLastName"
                value={form.gifterLastName}
                onChange={handleChange}
                placeholder="Rivera"
                required
              />
            </FormField>
          </div>
          <FormField label="Your email address" required hint="We'll send your confirmation here.">
            <input
              type="email"
              name="gifterEmail"
              value={form.gifterEmail}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </FormField>
        </div>
      </div>

      {/* ── Recipient details ── */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-stone-800 mb-4">
          Who are you gifting this to?
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Their first name" required>
              <input
                type="text"
                name="recipientFirstName"
                value={form.recipientFirstName}
                onChange={handleChange}
                placeholder="Jamie"
                required
              />
            </FormField>
            <FormField label="Their last name" required>
              <input
                type="text"
                name="recipientLastName"
                value={form.recipientLastName}
                onChange={handleChange}
                placeholder="Garcia"
                required
              />
            </FormField>
          </div>
          <FormField label="Their email address" required hint="So we can reach them to schedule.">
            <input
              type="email"
              name="recipientEmail"
              value={form.recipientEmail}
              onChange={handleChange}
              placeholder="them@example.com"
              required
            />
          </FormField>
          <FormField label="Their zip code" required hint="We'll confirm we serve their area.">
            <input
              type="text"
              name="recipientZip"
              value={form.recipientZip}
              onChange={handleChange}
              placeholder="07601"
              maxLength={10}
              required
            />
          </FormField>
        </div>
      </div>

      {/* ── Optional extras ── */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-stone-800 mb-4">
          A little more (optional)
        </h3>
        <div className="space-y-4">
          <FormField label="What's the occasion?">
            <select name="occasion" value={form.occasion} onChange={handleChange}>
              <option value="">Select an occasion (optional)</option>
              <option value="baby-shower">Baby shower</option>
              <option value="just-because">Just because</option>
              <option value="other">Other</option>
            </select>
          </FormField>
          <FormField label="Personal message">
            <textarea
              name="giftMessage"
              value={form.giftMessage}
              onChange={handleChange}
              rows={3}
              placeholder="Add a note to include when we reach out to them…"
            />
          </FormField>
        </div>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          {error}
        </div>
      )}

      {/* ── Submit ── */}
      <button
        type="submit"
        disabled={!isReady || submitting}
        className="btn-primary w-full text-base py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? 'Sending…' : 'Send My Gift Inquiry'}
      </button>

      <p className="text-xs text-stone-400 text-center">
        No payment required now — we'll be in touch within one business day
        to arrange everything.
      </p>
    </form>
  )
}

// ── Shared input/select/textarea styling helper ──────────────────
function FormField({ label, hint, required, children }) {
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
