import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import Anthropic from '@anthropic-ai/sdk'

// ── System prompt (mirrors api/compare.js exactly) ──────────────────────────
const SYSTEM_PROMPT = `You are a friendly, knowledgeable baby gear expert with years of hands-on experience helping families find the right equipment. You give warm, practical advice — like a trusted friend who happens to know everything about strollers, car seats, carriers, and travel cribs. Avoid jargon. Be direct. Always end with a clear recommendation tailored to the parent's lifestyle and budget.

Format your response with these three clearly labeled sections:
**What each option is best for** — briefly describe who each product suits best (2–3 sentences each)
**The key tradeoff to know** — the single most important thing to understand when choosing between these options
**My recommendation for you** — a direct, personalised pick based on the parent's lifestyle and budget, with a one-sentence reason why`

/**
 * Vite plugin that handles POST /api/compare requests during local development.
 * In production, Vercel routes this to the serverless function in /api/compare.js.
 * Reads ANTHROPIC_API_KEY from the .env file via Vite's loadEnv.
 */
function devApiPlugin(env) {
  return {
    name: 'api-compare-dev',
    configureServer(server) {
      server.middlewares.use('/api/compare', (req, res) => {
        // Only handle POST
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        // Collect request body
        let body = ''
        req.on('data', (chunk) => { body += chunk.toString() })
        req.on('end', async () => {
          try {
            const { products, filters, category } = JSON.parse(body)

            if (!products || !Array.isArray(products) || products.length < 2) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Please select at least 2 products to compare.' }))
              return
            }

            // Build structured prompt (same logic as api/compare.js)
            const productSummaries = products.map((p) => `
Product: ${p.name} by ${p.brand}
Price: ~$${p.price}
Best for: ${p.bestFor}
Pros: ${p.pros.join(', ')}
Cons: ${p.cons.join(', ')}
Specs: ${JSON.stringify(p.specs)}
`).join('\n---\n')

            const filterSummary = `
Parent's lifestyle: ${filters?.lifestyle || 'not specified'}
Budget range: ${filters?.budget || 'not specified'}
Portability priority: ${filters?.storage || 'not specified'}
Ease of use priority: ${filters?.easeOfUse || 'not specified'}
Category: ${category || 'not specified'}
`
            const userMessage = `Please compare these ${products.length} ${category} options for a parent with the following profile:

${filterSummary}

Products to compare:
${productSummaries}

Give your honest, friendly expert recommendation.`

            const apiKey = env.ANTHROPIC_API_KEY
            if (!apiKey || apiKey.startsWith('sk-ant-xxx')) {
              res.statusCode = 401
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({
                error: 'ANTHROPIC_API_KEY is not set. Add your key to the .env file to use this feature.',
              }))
              return
            }

            const client = new Anthropic({ apiKey })
            const message = await client.messages.create({
              model: 'claude-sonnet-4-20250514',
              max_tokens: 1024,
              system: SYSTEM_PROMPT,
              messages: [{ role: 'user', content: userMessage }],
            })

            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ comparison: message.content[0]?.text || '' }))

          } catch (err) {
            console.error('[Dev API /api/compare] Error:', err.message)
            const status = err.status || 500
            const message =
              status === 401 ? 'API key is invalid or missing. Check your ANTHROPIC_API_KEY in .env.' :
              status === 429 ? 'Too many requests. Please wait a moment and try again.' :
              err.message || 'Unable to generate comparison right now.'
            res.statusCode = status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: message }))
          }
        })
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load .env file — '' prefix means load ALL variables (not just VITE_ ones)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      devApiPlugin(env), // handles /api/compare in dev; Vercel handles it in production
    ],
    server: {
      port: 3000,
    },
  }
})
