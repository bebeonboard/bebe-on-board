import { useEffect } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// 👉 Replace this with your real Calendly event URL once your account is set up.
//    Create a free account at calendly.com, add your Google Calendar, then paste
//    the event link here (e.g. https://calendly.com/jamie-bebe/full-demo).
// ─────────────────────────────────────────────────────────────────────────────
const CALENDLY_URL = 'https://calendly.com/YOUR_USERNAME/bebe-on-board'

// ─────────────────────────────────────────────────────────────────────────────
// Scoped CSS — every selector prefixed with .bwiz to avoid Tailwind conflicts.
// ─────────────────────────────────────────────────────────────────────────────
const CSS = `
:root{
  --navy:#1B2E4B;--sage:#7D9B7A;--sand:#C9B99A;--gold:#D4A843;
  --offwht:#FAF7F2;--ltsage:#EAF2EA;--ltsand:#FFF8EE;
  --ltgray:#F5F5F0;--mid:#5A6A7A;--char:#2D2D2D;
  --green:#2E7D32;--ltgreen:#E8F5E9;--border:#E0D8CC;
  --shadow:rgba(27,46,75,0.10);--ltnavy:#EEF2F7;
}
.bwiz *{box-sizing:border-box;margin:0;padding:0}
.bwiz{font-family:'DM Sans',sans-serif;background:var(--offwht);color:var(--char)}
.bwiz .page{display:flex;min-height:calc(100vh - 64px)}
.bwiz .sidebar{width:220px;flex-shrink:0;background:var(--navy);padding:32px 20px;display:flex;flex-direction:column;gap:6px}
.bwiz .step-label{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--sand);margin-bottom:14px;font-weight:400}
.bwiz .step-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:6px;cursor:pointer;transition:background .18s}
.bwiz .step-item.active{background:rgba(125,155,122,.22)}
.bwiz .step-num{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--sand);font-weight:500;flex-shrink:0}
.bwiz .step-item.active .step-num{background:var(--sage);color:#fff}
.bwiz .step-item.done .step-num{background:var(--green);color:#fff}
.bwiz .step-text{font-size:12px;color:var(--offwht);font-weight:300;line-height:1.3}
.bwiz .step-item.active .step-text{font-weight:500;color:#fff}
.bwiz .step-item.done{opacity:.55}
.bwiz .main{flex:1;padding:32px 40px;overflow-y:auto}
.bwiz .step-panel{display:none}
.bwiz .step-panel.active{display:block}
.bwiz .step-title{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:600;color:var(--navy);margin-bottom:6px}
.bwiz .step-sub{font-size:13px;color:var(--mid);margin-bottom:24px;font-weight:300;line-height:1.5}
.bwiz .progress{display:flex;gap:4px;margin-bottom:26px}
.bwiz .prog-seg{height:3px;flex:1;border-radius:2px;background:var(--border);transition:background .3s}
.bwiz .prog-seg.done{background:var(--sage)}
.bwiz .prog-seg.active{background:var(--navy)}
.bwiz .calendly-wrap{border:1px solid var(--border);border-radius:12px;overflow:hidden;box-shadow:0 2px 12px var(--shadow);background:#fff}
.bwiz .calendly-inline-widget{min-width:320px;height:660px}
.bwiz .calendly-confirmed{display:none;align-items:center;gap:10px;margin-top:16px;background:var(--ltgreen);border:1px solid var(--green);border-radius:8px;padding:12px 16px;font-size:13px;color:var(--green);font-weight:500}
.bwiz .form-section{background:#fff;border:1px solid var(--border);border-radius:12px;padding:22px 24px;margin-bottom:18px;box-shadow:0 1px 6px var(--shadow)}
.bwiz .form-section-title{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--sage);font-weight:500;margin-bottom:14px;padding-bottom:8px;border-bottom:1px solid var(--border)}
.bwiz .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
.bwiz .form-row.full{grid-template-columns:1fr}
.bwiz .form-row.three{grid-template-columns:1fr 1fr 1fr}
.bwiz label{display:block;font-size:11px;font-weight:500;color:var(--mid);margin-bottom:5px;letter-spacing:.04em;text-transform:uppercase}
.bwiz input,.bwiz textarea,.bwiz select{width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:7px;font-family:'DM Sans',sans-serif;font-size:13px;color:var(--char);background:var(--offwht);transition:border-color .15s;outline:none}
.bwiz input:focus,.bwiz textarea:focus,.bwiz select:focus{border-color:var(--sage);background:#fff}
.bwiz textarea{resize:vertical;min-height:72px}
.bwiz .hint{font-size:11px;color:var(--mid);margin-top:4px;font-style:italic;line-height:1.4}
.bwiz .session-types{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.bwiz .session-card{border:1.5px solid var(--border);border-radius:10px;padding:16px;cursor:pointer;transition:all .18s;background:#fff}
.bwiz .session-card:hover{border-color:var(--sage);background:var(--ltsage)}
.bwiz .session-card.selected{border-color:var(--navy);background:var(--ltnavy);box-shadow:0 0 0 2px rgba(27,46,75,.15)}
.bwiz .session-icon{font-size:22px;margin-bottom:8px}
.bwiz .session-name{font-size:13px;font-weight:500;color:var(--navy);margin-bottom:4px}
.bwiz .session-dur{font-size:11px;color:var(--sage);font-weight:500;margin-bottom:6px}
.bwiz .session-desc{font-size:11px;color:var(--mid);line-height:1.5}
.bwiz .product-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.bwiz .product-item{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border:1.5px solid var(--border);border-radius:8px;cursor:pointer;background:#fff;transition:all .15s}
.bwiz .product-item:hover{border-color:var(--sage);background:var(--ltsage)}
.bwiz .product-item.selected{border-color:var(--sage);background:var(--ltsage)}
.bwiz .checkmark{width:17px;height:17px;border-radius:4px;border:1.5px solid var(--border);flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;transition:all .15s;font-size:10px}
.bwiz .product-item.selected .checkmark{background:var(--sage);border-color:var(--sage);color:#fff}
.bwiz .product-name{font-size:12px;font-weight:500;color:var(--char)}
.bwiz .product-brands{font-size:10px;color:var(--mid);margin-top:2px}
.bwiz .summary-block{background:var(--navy);color:var(--offwht);border-radius:12px;padding:22px 24px;margin-bottom:18px}
.bwiz .summary-block h3{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--sand);margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(201,185,154,.3)}
.bwiz .summary-row{display:flex;gap:14px;margin-bottom:10px;align-items:flex-start}
.bwiz .summary-key{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--sand);width:110px;flex-shrink:0;padding-top:2px}
.bwiz .summary-val{font-size:13px;color:var(--offwht);line-height:1.5}
.bwiz .summary-tag{display:inline-block;padding:3px 8px;background:rgba(125,155,122,.25);border-radius:4px;font-size:11px;color:var(--sage);margin:2px 2px 2px 0}
.bwiz .nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:18px;border-top:1px solid var(--border)}
.bwiz .btn{padding:11px 28px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;cursor:pointer;transition:all .18s;border:none;letter-spacing:.02em}
.bwiz .btn-secondary{background:#fff;color:var(--navy);border:1.5px solid var(--border)}
.bwiz .btn-secondary:hover{border-color:var(--sage);background:var(--ltsage)}
.bwiz .btn-primary{background:var(--navy);color:#fff}
.bwiz .btn-primary:hover{background:#24406a;box-shadow:0 4px 14px rgba(27,46,75,.3)}
.bwiz .btn-primary:disabled{background:var(--mid);cursor:not-allowed;box-shadow:none}
.bwiz .btn-confirm{background:var(--sage);color:#fff;padding:13px 36px;font-size:14px}
.bwiz .btn-confirm:hover{background:#6a8a67;box-shadow:0 4px 14px rgba(125,155,122,.4)}
.bwiz .confirmation{text-align:center;padding:48px 32px}
.bwiz .conf-icon{font-size:56px;margin-bottom:16px}
.bwiz .conf-title{font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:600;color:var(--navy);margin-bottom:10px}
.bwiz .conf-sub{font-size:14px;color:var(--mid);max-width:420px;margin:0 auto 28px;line-height:1.6}
.bwiz .conf-details{background:#fff;border:1px solid var(--border);border-radius:12px;padding:22px;max-width:460px;margin:0 auto;text-align:left;box-shadow:0 2px 12px var(--shadow)}
`

// ─────────────────────────────────────────────────────────────────────────────
// HTML — 5 steps + confirmation screen.
// Step 1: Calendly inline embed (replaces old date + time steps).
// Steps 2–5: session type, products, location, review.
// ─────────────────────────────────────────────────────────────────────────────
const HTML = `
<div class="page">
  <nav class="sidebar">
    <div class="step-label">Your booking</div>
    <div class="step-item active" data-step="1" onclick="goStep(1)"><div class="step-num">1</div><div class="step-text">Choose a date &amp; time</div></div>
    <div class="step-item" data-step="2" onclick="goStep(2)"><div class="step-num">2</div><div class="step-text">Session type</div></div>
    <div class="step-item" data-step="3" onclick="goStep(3)"><div class="step-num">3</div><div class="step-text">Products to demo</div></div>
    <div class="step-item" data-step="4" onclick="goStep(4)"><div class="step-num">4</div><div class="step-text">Location details</div></div>
    <div class="step-item" data-step="5" onclick="goStep(5)"><div class="step-num">5</div><div class="step-text">Review &amp; confirm</div></div>
  </nav>
  <main class="main">
    <div class="progress">
      <div class="prog-seg active" id="p1"></div><div class="prog-seg" id="p2"></div>
      <div class="prog-seg" id="p3"></div><div class="prog-seg" id="p4"></div>
      <div class="prog-seg" id="p5"></div>
    </div>

    <!-- STEP 1: Calendly -->
    <div class="step-panel active" id="step1">
      <div class="step-title">Choose a date &amp; time</div>
      <div class="step-sub">Pick a slot that works for you. Your calendar invite will arrive by email as soon as you confirm below.</div>
      <div class="calendly-wrap">
        <div class="calendly-inline-widget" id="calendlyWidget"></div>
      </div>
      <div class="calendly-confirmed" id="calendlyConfirmed">
        ✅&nbsp; Your slot is reserved — continue below to finish your booking.
      </div>
      <div class="nav-row">
        <div></div>
        <button class="btn btn-primary" id="step1Next" onclick="goStep(2)" disabled>Choose session type →</button>
      </div>
    </div>

    <!-- STEP 2: Session Type -->
    <div class="step-panel" id="step2">
      <div class="step-title">Session type</div>
      <div class="step-sub">All sessions take place at your home or in your driveway.</div>
      <div class="session-types">
        <div class="session-card" onclick="selectSession(this,'essentials')">
          <div class="session-icon">🧸</div>
          <div class="session-name">The Essentials Session</div>
          <div class="session-dur">45 minutes · $89</div>
          <div class="session-desc">Focused guidance on 1–2 products you're comparing. Includes CPST car seat installation and manufacturer registration.</div>
        </div>
        <div class="session-card" onclick="selectSession(this,'full')">
          <div class="session-icon">🌟</div>
          <div class="session-name">The Full Travel System</div>
          <div class="session-dur">75 minutes · $129</div>
          <div class="session-desc">Complete stroller, car seat, and carrier system walkthrough. Includes CPST installation, carrier fit assessment, and manufacturer registration.</div>
        </div>
      </div>
      <div class="nav-row">
        <button class="btn btn-secondary" onclick="goStep(1)">← Back</button>
        <button class="btn btn-primary" id="step2Next" onclick="goStep(3)" disabled>Choose products →</button>
      </div>
    </div>

    <!-- STEP 3: Products -->
    <div class="step-panel" id="step3">
      <div class="step-title">What would you like to see?</div>
      <div class="step-sub">Select the products you want demonstrated. Jamie will make sure they're loaded and ready for your visit.</div>
      <div class="form-section">
        <div class="form-section-title">Strollers</div>
        <div class="product-grid" id="strollerGrid"></div>
      </div>
      <div class="form-section">
        <div class="form-section-title">Infant Car Seats</div>
        <div class="product-grid" id="carSeatGrid"></div>
      </div>
      <div class="form-section">
        <div class="form-section-title">Carriers</div>
        <div class="product-grid" id="otherGrid"></div>
      </div>
      <div class="nav-row">
        <button class="btn btn-secondary" onclick="goStep(2)">← Back</button>
        <button class="btn btn-primary" onclick="goStep(4)">Add location details →</button>
      </div>
    </div>

    <!-- STEP 4: Location -->
    <div class="step-panel" id="step4">
      <div class="step-title">Location details</div>
      <div class="step-sub">Jamie comes to you. These details help plan the visit and ensure the van can park safely.</div>
      <div class="form-section">
        <div class="form-section-title">Your address</div>
        <div class="form-row full"><div>
          <label>Street address</label>
          <input type="text" id="addr1" placeholder="123 Maple Street" oninput="checkStep4()">
        </div></div>
        <div class="form-row three">
          <div><label>City</label><input type="text" id="city" placeholder="Montclair" oninput="checkStep4()"></div>
          <div><label>State</label><input type="text" id="state" value="NJ" oninput="checkStep4()"></div>
          <div><label>ZIP</label><input type="text" id="zip" placeholder="07042" oninput="checkStep4()"></div>
        </div>
      </div>
      <div class="form-section">
        <div class="form-section-title">Van parking</div>
        <div class="form-row full"><div>
          <label>Best place to park the Bebé On Board van</label>
          <textarea id="parking" placeholder="e.g. Pull into the driveway — room for a large van on the right side. Or: Street parking on Oak Ave in front of house." oninput="checkStep4()"></textarea>
          <div class="hint">The BrightDrop 400 is about 20 ft long. A clear driveway, wide street, or cul-de-sac works well.</div>
        </div></div>
        <div class="form-row full"><div>
          <label>Gate code or access notes (if any)</label>
          <input type="text" id="access" placeholder="e.g. Gate code #1234, ring doorbell on arrival">
        </div></div>
      </div>
      <div class="form-section">
        <div class="form-section-title">A few more details</div>
        <div class="form-row full"><div>
          <label>Vehicle make &amp; model (for car seat demo)</label>
          <input type="text" id="vehicle" placeholder="e.g. 2023 Honda Pilot">
        </div></div>
        <div class="form-row full"><div>
          <label>Anything else Jamie should know?</label>
          <textarea id="notes" placeholder="e.g. Twins expected in March, narrow hallway so on-van demo preferred..."></textarea>
        </div></div>
      </div>
      <div class="nav-row">
        <button class="btn btn-secondary" onclick="goStep(3)">← Back</button>
        <button class="btn btn-primary" id="step4Next" onclick="goStep(5)" disabled>Review booking →</button>
      </div>
    </div>

    <!-- STEP 5: Review -->
    <div class="step-panel" id="step5">
      <div class="step-title">Review your booking</div>
      <div class="step-sub">Your date and time are already confirmed via Calendly. Once you submit, Jamie will receive your session details and reach out to confirm everything.</div>
      <div class="summary-block"><h3>📋 Session Summary</h3><div id="summaryContent"></div></div>
      <div class="form-section">
        <div class="form-section-title">Cancellation policy</div>
        <p style="font-size:12px;color:var(--mid);line-height:1.6">Free cancellation up to 48 hours before your session. Within 48 hours may incur a $25 fee. To reschedule: <strong>hello@bebeonboard.com</strong></p>
      </div>
      <div class="nav-row">
        <button class="btn btn-secondary" onclick="goStep(4)">← Back</button>
        <button class="btn btn-confirm" onclick="confirmBooking()">Submit session details ✓</button>
      </div>
    </div>

    <!-- STEP 6: Confirmed -->
    <div class="step-panel" id="step6">
      <div class="confirmation">
        <div class="conf-icon">🌿</div>
        <div class="conf-title">You're all set!</div>
        <div class="conf-sub">Your Calendly invite is already in your inbox. Jamie will follow up with a prep checklist before your session.</div>
        <div class="conf-details" id="confDetails"></div>
        <p style="margin-top:20px;font-size:12px;color:var(--mid)">Questions? Email <strong>hello@bebeonboard.com</strong></p>
      </div>
    </div>
  </main>
</div>
`

export default function BookingWizardPage() {
  useEffect(() => {
    // Load Calendly widget script
    if (!document.getElementById('bwiz-calendly-script')) {
      const s = document.createElement('script')
      s.id = 'bwiz-calendly-script'
      s.src = 'https://assets.calendly.com/assets/external/widget.js'
      s.async = true
      document.head.appendChild(s)
    }

    // Load fonts
    if (!document.getElementById('bwiz-fonts')) {
      const link = document.createElement('link')
      link.id = 'bwiz-fonts'
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap'
      document.head.appendChild(link)
    }

    // ── State ───────────────────────────────────────────────────────────────
    const state = {
      step: 1,
      calendlyScheduled: false,
      sessionType: null,
      products: [],
    }

    // ── Init Calendly widget ────────────────────────────────────────────────
    function initCalendly() {
      const el = document.getElementById('calendlyWidget')
      if (!el || el.dataset.initialized) return
      el.dataset.initialized = 'true'
      el.setAttribute('data-url', CALENDLY_URL + '?hide_gdpr_banner=1&primary_color=1B2E4B')
      // If the script already loaded, initialise now; otherwise it auto-scans on load.
      if (window.Calendly) {
        window.Calendly.initInlineWidget({
          url: CALENDLY_URL + '?hide_gdpr_banner=1&primary_color=1B2E4B',
          parentElement: el,
        })
      }
    }
    // Try immediately (script may already be cached), and after a short delay
    initCalendly()
    const initTimer = setTimeout(initCalendly, 1500)

    // ── Calendly event listener ─────────────────────────────────────────────
    function onCalendlyMessage(e) {
      if (!e.data || e.data.event !== 'calendly.event_scheduled') return
      state.calendlyScheduled = true
      const btn = document.getElementById('step1Next')
      if (btn) btn.disabled = false
      const msg = document.getElementById('calendlyConfirmed')
      if (msg) msg.style.display = 'flex'
    }
    window.addEventListener('message', onCalendlyMessage)

    // ── Session selection ───────────────────────────────────────────────────
    function selectSession(card, type) {
      document.querySelectorAll('.session-card').forEach(c => c.classList.remove('selected'))
      card.classList.add('selected')
      state.sessionType = type
      document.getElementById('step2Next').disabled = false
    }

    // ── Products ────────────────────────────────────────────────────────────
    const PRODUCTS = {
      strollers: [
        { id: 'vista', name: 'UPPAbaby Vista V3',    brands: 'Greyson, Gregory + more colorways' },
        { id: 'mixx',  name: 'Nuna MIXX Next',        brands: 'Caviar, Hazel + other colorways' },
        { id: 'fox5',  name: 'Bugaboo Fox 5',          brands: 'Dark neutral colorways' },
        { id: 'trvl',  name: 'Nuna TRVL (compact)',    brands: 'Lightweight travel option' },
      ],
      carSeats: [
        { id: 'pipa',  name: 'Nuna PIPA RX',          brands: 'Top crash test rating · rigid LATCH' },
        { id: 'mesa',  name: 'UPPAbaby Mesa V3',       brands: 'Direct attach to Vista / Cruz' },
        { id: 'kf35',  name: 'Chicco KeyFit 35',       brands: 'Most stroller-compatible · anti-rebound bar' },
      ],
      other: [
        { id: 'ergo',  name: 'Ergobaby Omni 360',     brands: 'Newborn–48 mo · 4 carry positions' },
        { id: 'beco',  name: 'Beco Gemini',            brands: 'Lightweight · easy to use' },
        { id: 'solly', name: 'Solly Baby Wrap',        brands: 'Stretchy newborn wrap · softest option' },
        // Travel cribs — Phase 3 (Year 2) reintroduction
      ],
    }

    function buildProducts() {
      const makeGrid = (products, gid) => {
        const el = document.getElementById(gid); if (!el) return
        el.innerHTML = products.map(p => {
          const sel = state.products.includes(p.id)
          return `<div class="product-item${sel ? ' selected' : ''}" onclick="toggleProduct('${p.id}',this)">` +
                 `<div class="checkmark">${sel ? '✓' : ''}</div>` +
                 `<div><div class="product-name">${p.name}</div><div class="product-brands">${p.brands}</div></div></div>`
        }).join('')
      }
      makeGrid(PRODUCTS.strollers, 'strollerGrid')
      makeGrid(PRODUCTS.carSeats,  'carSeatGrid')
      makeGrid(PRODUCTS.other,     'otherGrid')
    }

    function toggleProduct(id, el) {
      if (state.products.includes(id)) {
        state.products = state.products.filter(p => p !== id)
        el.classList.remove('selected'); el.querySelector('.checkmark').textContent = ''
      } else {
        state.products.push(id)
        el.classList.add('selected'); el.querySelector('.checkmark').textContent = '✓'
      }
    }

    // ── Location step validation ────────────────────────────────────────────
    function checkStep4() {
      const ok = ['addr1', 'city', 'zip', 'parking']
        .every(id => document.getElementById(id)?.value.trim())
      const btn = document.getElementById('step4Next'); if (btn) btn.disabled = !ok
    }

    // ── Summary ─────────────────────────────────────────────────────────────
    function buildSummary() {
      const sNames = {
        essentials: 'The Essentials Session (45 min · $89)',
        full:       'The Full Travel System (75 min · $129)',
      }
      const allP = [...PRODUCTS.strollers, ...PRODUCTS.carSeats, ...PRODUCTS.other]
      const selP = allP.filter(p => state.products.includes(p.id))
      const g    = id => document.getElementById(id)?.value || ''
      const addr = [g('addr1'), g('city'), g('state'), g('zip')].filter(Boolean).join(', ')
      const rows = [
        ['Date & time',  'Confirmed via Calendly — check your email for the invite'],
        ['Session',      sNames[state.sessionType] || '—'],
        ['Address',      addr],
        ['Van parking',  g('parking') || '—'],
        ['Products',     selP.length
          ? selP.map(p => `<span class="summary-tag">${p.name}</span>`).join('')
          : `<span style="color:var(--sand);font-size:12px">None selected — Jamie will bring a full range</span>`],
        ['Vehicle',      g('vehicle') || 'Not specified'],
        ['Notes',        g('notes') || '—'],
      ]
      const sc = document.getElementById('summaryContent')
      if (sc) sc.innerHTML = rows.map(([k, v]) =>
        `<div class="summary-row"><div class="summary-key">${k}</div><div class="summary-val">${v}</div></div>`
      ).join('')
      const cd = document.getElementById('confDetails')
      if (cd) cd.innerHTML = `
        <div class="summary-row"><div class="summary-key" style="color:var(--mid)">Date &amp; time</div><div class="summary-val" style="color:var(--green);font-weight:500">Confirmed — check your inbox</div></div>
        <div class="summary-row"><div class="summary-key" style="color:var(--mid)">Session</div><div class="summary-val" style="color:var(--char)">${sNames[state.sessionType] || '—'}</div></div>
        <div class="summary-row"><div class="summary-key" style="color:var(--mid)">Address</div><div class="summary-val" style="color:var(--char)">${addr}</div></div>`
    }

    // ── Step navigation ─────────────────────────────────────────────────────
    function goStep(n) {
      if (n === 2 && !state.calendlyScheduled) return
      if (n === 3) buildProducts()
      if (n === 5) buildSummary()
      state.step = n
      document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'))
      document.getElementById('step' + n)?.classList.add('active')
      document.querySelectorAll('.step-item').forEach(item => {
        const s = parseInt(item.dataset.step)
        item.classList.remove('active', 'done')
        if (s === n) item.classList.add('active')
        if (s < n)  { item.classList.add('done'); item.querySelector('.step-num').textContent = '✓' }
        else item.querySelector('.step-num').textContent = s
      })
      for (let i = 1; i <= 5; i++) {
        const seg = document.getElementById('p' + i)
        if (seg) seg.className = 'prog-seg ' + (i < n ? 'done' : i === n ? 'active' : '')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function confirmBooking() {
      buildSummary()
      document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'))
      document.getElementById('step6')?.classList.add('active')
      document.querySelectorAll('.step-item').forEach(item => {
        item.classList.add('done'); item.querySelector('.step-num').textContent = '✓'
      })
      document.querySelectorAll('.prog-seg').forEach(s => s.className = 'prog-seg done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    // ── Expose to global scope for inline onclick="" handlers ───────────────
    window.goStep         = goStep
    window.selectSession  = selectSession
    window.toggleProduct  = toggleProduct
    window.checkStep4     = checkStep4
    window.confirmBooking = confirmBooking

    return () => {
      clearTimeout(initTimer)
      window.removeEventListener('message', onCalendlyMessage)
      ;['goStep', 'selectSession', 'toggleProduct', 'checkStep4', 'confirmBooking']
        .forEach(k => delete window[k])
    }
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bwiz" dangerouslySetInnerHTML={{ __html: HTML }} />
    </>
  )
}
