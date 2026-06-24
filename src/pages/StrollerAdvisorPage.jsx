import { useEffect } from 'react'

/**
 * StrollerAdvisorPage.jsx
 *
 * 4-step stroller recommendation quiz powered by the Anthropic API.
 * Produces 3 ranked stroller picks + a personalized consultation script
 * Jamie can copy before calling or arriving at a session.
 *
 * CSS is scoped to .sadv to avoid conflicts with the site's Tailwind classes.
 * All JS runs in a useEffect closure and is attached to window so that
 * inline onclick="" attributes in the HTML can reach it.
 * API calls go to /api/recommend (Netlify Function proxy) — never directly
 * to the Anthropic API, so the key is never exposed in the browser.
 */

// ── Scoped CSS ────────────────────────────────────────────────────────────────
const CSS = `
:root {
  --navy: #1B2E4B;
  --sage: #7D9B7A;
  --sand: #C9B99A;
  --cream: #FAF7F2;
  --gold: #D4A843;
  --text: #2C2C2C;
  --light: #F0EDE8;
  --border: #E0D9D0;
  --white: #ffffff;
}

.sadv *, .sadv *::before, .sadv *::after { box-sizing: border-box; }

.sadv {
  font-family: 'DM Sans', sans-serif;
  color: var(--text);
}

/* ── Page container ─────────────────────────────────── */
.sadv .page {
  max-width: 780px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.sadv .page-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(26px, 5vw, 38px);
  color: var(--navy);
  line-height: 1.2;
  margin-bottom: 10px;
}
.sadv .page-title em { color: var(--sage); font-style: italic; }

.sadv .page-subtitle {
  font-size: 15px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 40px;
  max-width: 560px;
}

/* ── Step progress bar ──────────────────────────────── */
.sadv .steps-bar {
  display: flex;
  gap: 0;
  margin-bottom: 40px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--border);
}
.sadv .step-tab {
  flex: 1;
  padding: 10px 6px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  color: #999;
  background: var(--white);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: all 0.2s;
  border-right: 1px solid var(--border);
  cursor: default;
}
.sadv .step-tab:last-child { border-right: none; }
.sadv .step-tab.active { background: var(--navy); color: var(--white); }
.sadv .step-tab.done   { background: var(--sage); color: var(--white); }

/* ── Cards (renamed sadv-card to avoid Tailwind conflict) ─── */
.sadv .sadv-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(27,46,75,0.06);
}
.sadv .card-title {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  color: var(--navy);
  margin-bottom: 6px;
}
.sadv .card-desc {
  font-size: 13px;
  color: #777;
  margin-bottom: 24px;
  line-height: 1.5;
}

/* ── Question groups ─────────────────────────────────── */
.sadv .question { margin-bottom: 28px; }
.sadv .question:last-child { margin-bottom: 0; }
.sadv .q-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--navy);
  margin-bottom: 12px;
  display: block;
}
.sadv .q-label small {
  font-weight: 300;
  color: #888;
  display: block;
  margin-top: 2px;
  font-size: 12px;
}

/* ── Pill toggles ──────────────────────────────────── */
.sadv .pills { display: flex; flex-wrap: wrap; gap: 8px; }
.sadv .pill {
  padding: 8px 16px;
  border: 1.5px solid var(--border);
  border-radius: 100px;
  font-size: 13px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.15s;
  background: var(--white);
  color: var(--text);
  user-select: none;
}
.sadv .pill:hover { border-color: var(--sage); color: var(--sage); }
.sadv .pill.selected { background: var(--navy); border-color: var(--navy); color: var(--white); }
.sadv .pill.multi.selected { background: var(--sage); border-color: var(--sage); color: var(--white); }

/* ── Open text area ────────────────────────────────── */
.sadv .open-text {
  width: 100%;
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 14px 16px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text);
  background: var(--cream);
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.15s;
  outline: none;
}
.sadv .open-text:focus { border-color: var(--sage); background: var(--white); }
.sadv .open-text::placeholder { color: #bbb; }

/* ── Terrain grid ──────────────────────────────────── */
.sadv .terrain-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 10px;
}
.sadv .terrain-item {
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 14px 16px;
  cursor: pointer;
  transition: all 0.15s;
  background: var(--white);
  user-select: none;
}
.sadv .terrain-item:hover { border-color: var(--sage); }
.sadv .terrain-item.selected { border-color: var(--sage); background: #f0f5f0; }
.sadv .terrain-icon { font-size: 22px; margin-bottom: 6px; display: block; }
.sadv .terrain-label { font-size: 13px; font-weight: 500; color: var(--navy); display: block; }
.sadv .terrain-desc { font-size: 11px; color: #888; margin-top: 2px; display: block; }

/* ── Buttons (renamed to avoid Tailwind conflict) ──── */
.sadv .sadv-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  letter-spacing: 0.02em;
}
.sadv .sadv-btn-primary {
  background: var(--navy);
  color: var(--white);
  box-shadow: 0 4px 16px rgba(27,46,75,0.25);
}
.sadv .sadv-btn-primary:hover {
  background: #243d63;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(27,46,75,0.3);
}
.sadv .sadv-btn-primary:disabled {
  background: #ccc;
  box-shadow: none;
  transform: none;
  cursor: not-allowed;
}
.sadv .sadv-btn-secondary {
  background: transparent;
  color: var(--navy);
  border: 1.5px solid var(--border);
}
.sadv .sadv-btn-secondary:hover { border-color: var(--navy); }
.sadv .sadv-btn-row {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 32px;
  flex-wrap: wrap;
}

/* ── Results panel ─────────────────────────────────── */
.sadv .results-section { display: none; }
.sadv .results-section.visible { display: block; animation: saFadeUp 0.4s ease; }

@keyframes saFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

.sadv .rec-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(27,46,75,0.06);
}
.sadv .rec-header {
  background: var(--navy);
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sadv .rec-rank {
  background: var(--gold);
  color: var(--navy);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 100px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.sadv .rec-name {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  color: var(--white);
  font-weight: 600;
}
.sadv .rec-price { color: var(--sand); font-size: 14px; }
.sadv .rec-body { padding: 20px 24px; }
.sadv .rec-match { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.sadv .match-tag {
  background: var(--cream);
  border: 1px solid var(--border);
  color: var(--sage);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 100px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.sadv .rec-why { font-size: 14px; line-height: 1.6; color: #444; }

/* ── Consultation script card ────────────────────── */
.sadv .script-card {
  background: linear-gradient(135deg, var(--navy) 0%, #243d63 100%);
  border-radius: 20px;
  padding: 32px;
  color: var(--white);
  margin-top: 32px;
  position: relative;
  overflow: hidden;
}
.sadv .script-card::before {
  content: '"';
  position: absolute;
  top: -20px; left: 20px;
  font-family: 'Playfair Display', serif;
  font-size: 160px;
  color: rgba(255,255,255,0.06);
  line-height: 1;
}
.sadv .script-label {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.sadv .script-label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(255,255,255,0.15);
}
.sadv .script-text {
  font-family: 'Playfair Display', serif;
  font-size: 17px;
  line-height: 1.75;
  color: var(--white);
  font-style: italic;
  position: relative;
  z-index: 1;
  min-height: 60px;
}
.sadv .script-copy-btn {
  margin-top: 20px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.2);
  color: var(--white);
  padding: 8px 18px;
  border-radius: 100px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: 'DM Sans', sans-serif;
}
.sadv .script-copy-btn:hover { background: rgba(255,255,255,0.22); }

/* ── Loading ─────────────────────────────────────── */
.sadv .loading-overlay {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  gap: 16px;
}
.sadv .loading-overlay.visible { display: flex; }
.sadv .spinner {
  width: 40px; height: 40px;
  border: 3px solid var(--border);
  border-top-color: var(--sage);
  border-radius: 50%;
  animation: saSpin 0.8s linear infinite;
}
@keyframes saSpin { to { transform: rotate(360deg); } }
.sadv .loading-text { font-size: 14px; color: #777; text-align: center; line-height: 1.5; }

/* ── Misc ────────────────────────────────────────── */
.sadv .divider { border: none; border-top: 1px solid var(--border); margin: 32px 0; }
.sadv .error-box {
  background: #fff5f5;
  border: 1px solid #fcc;
  border-radius: 10px;
  padding: 16px 20px;
  color: #c00;
  font-size: 13px;
  display: none;
}
.sadv .error-box.visible { display: block; }
.sadv .start-over {
  font-size: 13px;
  color: var(--sage);
  cursor: pointer;
  text-decoration: underline;
  background: none;
  border: none;
  font-family: 'DM Sans', sans-serif;
}
`

// ── HTML (class names that conflict with Tailwind renamed: card→sadv-card, btn→sadv-btn, etc.) ──
const HTML = `
<div class="page">

  <h1 class="page-title">Find your <em>perfect</em> stroller.</h1>
  <p class="page-subtitle">Answer a few quick questions and we'll match you with the right stroller for your family — and prepare a personalized consultation just for you.</p>

  <!-- Step progress bar -->
  <div class="steps-bar">
    <div class="step-tab active" id="tab-1">Your Family</div>
    <div class="step-tab" id="tab-2">Lifestyle</div>
    <div class="step-tab" id="tab-3">Terrain</div>
    <div class="step-tab" id="tab-4">Your Note</div>
    <div class="step-tab" id="tab-5">Results</div>
  </div>

  <!-- ── STEP 1: Family ──────────────────────────────── -->
  <div id="step-1" class="step-content">
    <div class="sadv-card">
      <div class="card-title">Tell us about your family</div>
      <div class="card-desc">This helps us narrow down which stroller frame and configuration will suit you best.</div>

      <div class="question">
        <span class="q-label">How old is your baby? <small>Or when are you due?</small></span>
        <div class="pills" data-key="age" data-type="single">
          <div class="pill" data-val="newborn">Newborn / expecting</div>
          <div class="pill" data-val="under6">Under 6 months</div>
          <div class="pill" data-val="6to12">6–12 months</div>
          <div class="pill" data-val="toddler">Toddler (1–3 yrs)</div>
          <div class="pill" data-val="preschool">3+ years</div>
        </div>
      </div>

      <div class="question">
        <span class="q-label">How many children will use the stroller? <small>Now or in the near future.</small></span>
        <div class="pills" data-key="children" data-type="single">
          <div class="pill" data-val="one">Just one</div>
          <div class="pill" data-val="two_close">Two close in age (twins or Irish twins)</div>
          <div class="pill" data-val="two_gap">Two with a bigger age gap</div>
          <div class="pill" data-val="planning">Planning to expand the family</div>
        </div>
      </div>

      <div class="question">
        <span class="q-label">How tall are the primary caregivers? <small>Affects handlebar comfort on long walks.</small></span>
        <div class="pills" data-key="height" data-type="single">
          <div class="pill" data-val="short">Under 5'4"</div>
          <div class="pill" data-val="average">5'4"–5'10"</div>
          <div class="pill" data-val="tall">5'10"+</div>
          <div class="pill" data-val="mixed">Mix of heights</div>
        </div>
      </div>

      <div class="sadv-btn-row">
        <button class="sadv-btn sadv-btn-primary" onclick="goStep(2)">Continue →</button>
      </div>
    </div>
  </div>

  <!-- ── STEP 2: Lifestyle ───────────────────────────── -->
  <div id="step-2" class="step-content" style="display:none">
    <div class="sadv-card">
      <div class="card-title">Your strolling lifestyle</div>
      <div class="card-desc">No wrong answers — we just want to understand how you'll actually use it.</div>

      <div class="question">
        <span class="q-label">Where do you live?</span>
        <div class="pills" data-key="home" data-type="single">
          <div class="pill" data-val="house">House with driveway / garage</div>
          <div class="pill" data-val="apt_elevator">Apartment — elevator building</div>
          <div class="pill" data-val="apt_stairs">Apartment — walk-up / stairs</div>
          <div class="pill" data-val="townhouse">Townhouse</div>
        </div>
      </div>

      <div class="question">
        <span class="q-label">What's your car situation? <small>Affects how often you'll fold and lift.</small></span>
        <div class="pills" data-key="car" data-type="single">
          <div class="pill" data-val="suv">SUV / minivan — lots of trunk room</div>
          <div class="pill" data-val="sedan">Sedan — moderate trunk</div>
          <div class="pill" data-val="small">Small car / compact</div>
          <div class="pill" data-val="nocar">No car — mainly walking / transit</div>
        </div>
      </div>

      <div class="question">
        <span class="q-label">How often will you use it? <small>Select all that apply.</small></span>
        <div class="pills" data-key="frequency" data-type="multi">
          <div class="pill multi" data-val="daily">Daily walks</div>
          <div class="pill multi" data-val="errands">Errands &amp; shopping</div>
          <div class="pill multi" data-val="travel">Frequent travel / airports</div>
          <div class="pill multi" data-val="jogging">Jogging or active use</div>
          <div class="pill multi" data-val="occasional">Occasional outings only</div>
        </div>
      </div>

      <div class="question">
        <span class="q-label">What matters most to you? <small>Pick your top two.</small></span>
        <div class="pills" data-key="priority" data-type="multi">
          <div class="pill multi" data-val="smooth_ride">Smooth, cushioned ride</div>
          <div class="pill multi" data-val="lightweight">Lightweight &amp; easy to fold</div>
          <div class="pill multi" data-val="compact">Compact when folded</div>
          <div class="pill multi" data-val="versatile">Versatility (grows with baby)</div>
          <div class="pill multi" data-val="style">Style &amp; aesthetics</div>
          <div class="pill multi" data-val="storage">Large storage basket</div>
        </div>
      </div>

      <div class="sadv-btn-row">
        <button class="sadv-btn sadv-btn-secondary" onclick="goStep(1)">← Back</button>
        <button class="sadv-btn sadv-btn-primary" onclick="goStep(3)">Continue →</button>
      </div>
    </div>
  </div>

  <!-- ── STEP 3: Terrain ─────────────────────────────── -->
  <div id="step-3" class="step-content" style="display:none">
    <div class="sadv-card">
      <div class="card-title">Where will you stroll?</div>
      <div class="card-desc">Select every surface or environment you're likely to encounter. This drives wheel and suspension recommendations.</div>

      <div class="terrain-grid" id="terrain-grid">
        <div class="terrain-item" data-val="sidewalk">
          <span class="terrain-icon">🏘️</span>
          <span class="terrain-label">Suburban sidewalks</span>
          <span class="terrain-desc">Smooth to slightly cracked</span>
        </div>
        <div class="terrain-item" data-val="uneven">
          <span class="terrain-icon">🧱</span>
          <span class="terrain-label">Uneven pavement</span>
          <span class="terrain-desc">Old brick, cracked concrete</span>
        </div>
        <div class="terrain-item" data-val="downtown">
          <span class="terrain-icon">🏙️</span>
          <span class="terrain-label">Downtown / urban</span>
          <span class="terrain-desc">Tight spaces, curb cuts</span>
        </div>
        <div class="terrain-item" data-val="grass">
          <span class="terrain-icon">🌿</span>
          <span class="terrain-label">Grass / parks</span>
          <span class="terrain-desc">Soft, uneven ground</span>
        </div>
        <div class="terrain-item" data-val="trails">
          <span class="terrain-icon">🌲</span>
          <span class="terrain-label">Nature trails</span>
          <span class="terrain-desc">Gravel, packed dirt, roots</span>
        </div>
        <div class="terrain-item" data-val="beach">
          <span class="terrain-icon">🏖️</span>
          <span class="terrain-label">Beach / sand</span>
          <span class="terrain-desc">Loose, soft surfaces</span>
        </div>
        <div class="terrain-item" data-val="stores">
          <span class="terrain-icon">🛍️</span>
          <span class="terrain-label">Shops &amp; malls</span>
          <span class="terrain-desc">Smooth floors, tight aisles</span>
        </div>
        <div class="terrain-item" data-val="transit">
          <span class="terrain-icon">🚇</span>
          <span class="terrain-label">Public transit</span>
          <span class="terrain-desc">Buses, trains, gaps</span>
        </div>
      </div>

      <div class="sadv-btn-row" style="margin-top:28px">
        <button class="sadv-btn sadv-btn-secondary" onclick="goStep(2)">← Back</button>
        <button class="sadv-btn sadv-btn-primary" onclick="goStep(4)">Continue →</button>
      </div>
    </div>
  </div>

  <!-- ── STEP 4: Open text ───────────────────────────── -->
  <div id="step-4" class="step-content" style="display:none">
    <div class="sadv-card">
      <div class="card-title">Anything else on your mind?</div>
      <div class="card-desc">This is completely optional — but the more you share, the more personalized your recommendation will be. What strollers have you looked at? Any concerns, dealbreakers, or specific features you've been wondering about?</div>

      <div class="question">
        <span class="q-label">Your note to Jamie <small>Optional — free text, no limit.</small></span>
        <textarea class="open-text" id="open-note" rows="5"
          placeholder="e.g. 'We looked at the UPPAbaby Vista but worried it might be too bulky for our hallway. We walk a lot on the main street in town which has really uneven old brick sidewalks. We're also expecting a second child in about 18 months...'"></textarea>
      </div>

      <div class="sadv-btn-row">
        <button class="sadv-btn sadv-btn-secondary" onclick="goStep(3)">← Back</button>
        <button class="sadv-btn sadv-btn-primary" id="get-recs-btn" onclick="getRecommendations()">
          ✨ Get my recommendations
        </button>
      </div>
    </div>
  </div>

  <!-- ── STEP 5: Results ─────────────────────────────── -->
  <div id="step-5" class="step-content" style="display:none">

    <!-- Loading state -->
    <div class="loading-overlay" id="loading">
      <div class="spinner"></div>
      <div class="loading-text">Analyzing your answers<br>and preparing your recommendations…</div>
    </div>

    <div class="error-box" id="error-box"></div>

    <!-- Recommendation cards + consultation script -->
    <div class="results-section" id="results">
      <div id="rec-cards-container"></div>

      <hr class="divider">

      <div class="script-card">
        <div class="script-label">Your Personalized Consultation Script</div>
        <div class="script-text" id="script-text">Generating your script…</div>
        <button class="script-copy-btn" onclick="copyScript()">📋 Copy script</button>
      </div>

      <div class="sadv-btn-row" style="margin-top:32px">
        <button class="start-over" onclick="resetForm()">← Start over</button>
      </div>
    </div>

  </div>

</div>
`

// ── React component ───────────────────────────────────────────────────────────
export default function StrollerAdvisorPage() {
  useEffect(() => {
    // Load Playfair Display font (used for headings and script card)
    if (!document.getElementById('sadv-fonts')) {
      const link = document.createElement('link')
      link.id   = 'sadv-fonts'
      link.rel  = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap'
      document.head.appendChild(link)
    }

    // ── Quiz state ────────────────────────────────────
    const answers = {
      age:       null,
      children:  null,
      height:    null,
      home:      null,
      car:       null,
      frequency: [],
      priority:  [],
      terrain:   [],
      note:      ''
    }
    let currentStep = 1

    // ── Step navigation ───────────────────────────────
    function goStep(n) {
      const prevEl  = document.getElementById(`step-${currentStep}`)
      const prevTab = document.getElementById(`tab-${currentStep}`)
      if (prevEl)  prevEl.style.display = 'none'
      if (prevTab) { prevTab.classList.remove('active'); prevTab.classList.add('done') }

      currentStep = n
      const nextEl  = document.getElementById(`step-${n}`)
      const nextTab = document.getElementById(`tab-${n}`)
      if (nextEl)  nextEl.style.display = 'block'
      if (nextTab) { nextTab.classList.remove('done'); nextTab.classList.add('active') }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    // ── Prompt builder ────────────────────────────────
    function buildPrompt() {
      const terrainLabels = {
        sidewalk: 'suburban sidewalks',
        uneven:   'uneven/brick pavement',
        downtown: 'urban/downtown tight spaces',
        grass:    'grass and parks',
        trails:   'nature trails/gravel',
        beach:    'beach/sand',
        stores:   'shops and malls',
        transit:  'public transit'
      }
      const terrainText   = answers.terrain.map(t => terrainLabels[t] || t).join(', ') || 'unspecified'
      const ageText       = { newborn:'newborn/expecting', under6:'under 6 months', '6to12':'6-12 months', toddler:'toddler 1-3 years', preschool:'3+ years' }[answers.age] || 'unspecified'
      const childrenText  = { one:'one child', two_close:'twins/Irish twins', two_gap:'two with a big age gap', planning:'planning to expand' }[answers.children] || 'unspecified'
      const homeText      = { house:'house with garage', apt_elevator:'apartment with elevator', apt_stairs:'apartment walk-up stairs', townhouse:'townhouse' }[answers.home] || 'unspecified'
      const carText       = { suv:'SUV/minivan', sedan:'sedan', small:'small car', nocar:'no car/transit user' }[answers.car] || 'unspecified'
      const heightText    = { short:"under 5'4\"", average:"5'4\"-5'10\"", tall:"5'10\"+", mixed:'mixed caregiver heights' }[answers.height] || 'unspecified'
      const priorityText  = (answers.priority  || []).join(', ') || 'unspecified'
      const freqText      = (answers.frequency || []).join(', ') || 'unspecified'
      const noteText      = answers.note ? `Customer's own words: "${answers.note}"` : 'No additional note provided.'

      return `You are a CPST-certified baby gear consultant for Bebé On Board, a premium in-home stroller consultation service in North Jersey. Based on the customer data below, respond with a JSON object containing stroller recommendations and a personalized consultation script.

CUSTOMER PROFILE:
- Baby age: ${ageText}
- Number of children: ${childrenText}
- Caregiver height: ${heightText}
- Home: ${homeText}
- Car: ${carText}
- Use frequency: ${freqText}
- Priorities: ${priorityText}
- Terrain they'll encounter: ${terrainText}
- ${noteText}

AVAILABLE STROLLER INVENTORY (curated demo fleet — recommend only from this list):

Full-Size Premium:
- UPPAbaby Vista V3 ($1,099) — Best for families planning multiple children or seeking maximum versatility; converts Single→Double; magnetic harness, huge basket; pairs natively with MESA Max
- Nuna MIXX Next ($999) — Best for premium all-terrain performance with a magnetic one-hand fold and merino wool insert; great for suburban and urban parents who want a refined ride
- Bugaboo Fox 5 ($1,299) — Best for parents who prioritize ride quality and European design above all else; full suspension, one-hand fold, premium materials
- Cybex Priam ($1,299) — Best for design-conscious parents who want a distinctive aesthetic with full travel-system capability; fashion-forward, modular seat

Compact & Travel:
- Stokke YOYO3 ($599) — Best for apartment living, frequent travelers, or as a premium compact second stroller; overhead-bin capable fold at 13.9 lbs; pairs with Nuna PIPA RX

Specialty:
- Doona ($699) — Best for urban apartment living or simplified travel; the only infant car seat that converts directly into a stroller; no base needed, 4–35 lbs; ideal for parents who want maximum simplicity

Value-Tier Comparison:
- Mockingbird Single 3.0 ($395) — Best for families wanting premium features and quality at a more accessible direct-to-consumer price; converts Single→Double, magnetic buckle, car-seat compatible; excellent value reference point

FIT GUIDANCE:
- Multiple children or growing family → Vista V3 (expandable) or Mockingbird (affordable expandable)
- Apartment, elevator, or tight storage → YOYO3 or Doona (most compact footprints)
- Urban sidewalks + occasional transit → YOYO3, Doona, or MIXX Next
- Premium ride quality is top priority → Fox 5 or Priam
- Budget-conscious but quality-focused → Mockingbird Single 3.0
- Maximum simplicity, newborn through toddler → Doona (if primarily urban) or Vista V3 (if suburban)
- Design / aesthetics as a priority → Cybex Priam or Bugaboo Fox 5

Respond ONLY with valid JSON, no markdown, no explanation. Format:
{
  "recommendations": [
    {
      "rank": "Top Pick",
      "name": "Stroller Name",
      "price": "$X,XXX",
      "matchTags": ["tag1", "tag2", "tag3"],
      "why": "2-3 sentence explanation of why this fits their specific situation."
    },
    {
      "rank": "Runner-Up",
      "name": "Stroller Name",
      "price": "$X,XXX",
      "matchTags": ["tag1", "tag2"],
      "why": "2-3 sentence explanation."
    },
    {
      "rank": "Also Consider",
      "name": "Stroller Name",
      "price": "$X,XXX",
      "matchTags": ["tag1"],
      "why": "1-2 sentence explanation."
    }
  ],
  "consultScript": "A warm, natural 2-3 sentence opening script Jamie can say to the customer when initiating contact or starting the consultation on-site. Reference their specific situation, the terrain they mentioned, and their top recommendation by name. Should sound like a knowledgeable friend, not a salesperson. If they wrote a note, weave in something specific from it. End with a question or invitation to see the stroller."
}`
    }

    // ── API call — proxied through /api/recommend ─────
    async function getRecommendations() {
      answers.note = document.getElementById('open-note').value

      goStep(5)
      document.getElementById('loading').classList.add('visible')
      document.getElementById('results').classList.remove('visible')
      document.getElementById('error-box').classList.remove('visible')

      try {
        const response = await fetch('/api/recommend', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({ prompt: buildPrompt() })
        })

        const data = await response.json()
        // The proxy returns the full Anthropic response object
        const raw    = data.content.map(b => b.text || '').join('')
        const clean  = raw.replace(/```json|```/g, '').trim()
        const parsed = JSON.parse(clean)

        renderResults(parsed)
      } catch (err) {
        document.getElementById('loading').classList.remove('visible')
        const box = document.getElementById('error-box')
        box.textContent = 'Something went wrong generating your recommendations. Please try again.'
        box.classList.add('visible')
        console.error(err)
      }
    }

    // ── Render recommendation cards + script ──────────
    function renderResults(data) {
      document.getElementById('loading').classList.remove('visible')

      const container = document.getElementById('rec-cards-container')
      container.innerHTML = ''

      ;(data.recommendations || []).forEach(rec => {
        const tags = (rec.matchTags || []).map(t => `<span class="match-tag">${t}</span>`).join('')
        container.innerHTML += `
          <div class="rec-card">
            <div class="rec-header">
              <div>
                <div class="rec-name">${rec.name}</div>
                <div class="rec-price">${rec.price}</div>
              </div>
              <div class="rec-rank">${rec.rank}</div>
            </div>
            <div class="rec-body">
              <div class="rec-match">${tags}</div>
              <div class="rec-why">${rec.why}</div>
            </div>
          </div>`
      })

      document.getElementById('script-text').textContent = data.consultScript || ''
      document.getElementById('results').classList.add('visible')
    }

    // ── Copy consultation script to clipboard ─────────
    function copyScript() {
      const text = document.getElementById('script-text').textContent
      navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector('.sadv .script-copy-btn')
        btn.textContent = '✓ Copied!'
        setTimeout(() => { btn.textContent = '📋 Copy script' }, 2000)
      })
    }

    // ── Reset quiz without reloading the page ─────────
    function resetForm() {
      // Clear answer state
      Object.assign(answers, {
        age: null, children: null, height: null, home: null, car: null,
        frequency: [], priority: [], terrain: [], note: ''
      })

      // Clear UI selections
      document.querySelectorAll('.sadv .pill').forEach(p => p.classList.remove('selected'))
      document.querySelectorAll('.sadv .terrain-item').forEach(t => t.classList.remove('selected'))
      const noteEl = document.getElementById('open-note')
      if (noteEl) noteEl.value = ''

      // Clear results
      const container = document.getElementById('rec-cards-container')
      if (container) container.innerHTML = ''
      document.getElementById('results')?.classList.remove('visible')
      document.getElementById('error-box')?.classList.remove('visible')

      // Reset all step visibility and tab state
      for (let i = 1; i <= 5; i++) {
        const step = document.getElementById(`step-${i}`)
        const tab  = document.getElementById(`tab-${i}`)
        if (step) step.style.display = i === 1 ? 'block' : 'none'
        if (tab)  { tab.classList.remove('active', 'done'); if (i === 1) tab.classList.add('active') }
      }
      currentStep = 1
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    // ── Pill click handlers ───────────────────────────
    document.querySelectorAll('.sadv .pills').forEach(group => {
      const key  = group.dataset.key
      const type = group.dataset.type
      group.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
          const val = pill.dataset.val
          if (type === 'single') {
            group.querySelectorAll('.pill').forEach(p => p.classList.remove('selected'))
            pill.classList.add('selected')
            answers[key] = val
          } else {
            pill.classList.toggle('selected')
            if (!answers[key]) answers[key] = []
            if (pill.classList.contains('selected')) {
              answers[key].push(val)
            } else {
              answers[key] = answers[key].filter(v => v !== val)
            }
          }
        })
      })
    })

    // ── Terrain tile click handlers ───────────────────
    document.querySelectorAll('.sadv .terrain-item').forEach(item => {
      item.addEventListener('click', () => {
        item.classList.toggle('selected')
        const val = item.dataset.val
        if (item.classList.contains('selected')) {
          answers.terrain.push(val)
        } else {
          answers.terrain = answers.terrain.filter(v => v !== val)
        }
      })
    })

    // ── Expose functions to window for inline onclick ──
    window.goStep             = goStep
    window.getRecommendations = getRecommendations
    window.copyScript         = copyScript
    window.resetForm          = resetForm

    // ── Cleanup on unmount ────────────────────────────
    return () => {
      delete window.goStep
      delete window.getRecommendations
      delete window.copyScript
      delete window.resetForm
    }
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sadv" dangerouslySetInnerHTML={{ __html: HTML }} />
    </>
  )
}
