/**
 * api/compare.js
 *
 * Vercel serverless function — proxies the request to the Anthropic API.
 * The ANTHROPIC_API_KEY is stored as a Vercel environment variable and
 * is NEVER exposed to the browser.
 *
 * Endpoint: POST /api/compare
 * Body: { products: [...], filters: {...}, category: "strollers" }
 * Returns: { comparison: "..." }
 */

import Anthropic from '@anthropic-ai/sdk'

// System prompt from the project brief — defines the AI's persona
const SYSTEM_PROMPT = `You are a friendly, knowledgeable baby gear expert with years of hands-on experience helping families find the right equipment. You give warm, practical advice — like a trusted friend who happens to know everything about strollers, car seats, and baby carriers. Avoid jargon. Be direct. Always end with a clear recommendation tailored to the parent's lifestyle and budget.

Format your response with these three clearly labeled sections:
**What each option is best for** — briefly describe who each product suits best (2–3 sentences each)
**The key tradeoff to know** — the single most important thing to understand when choosing between these options
**My recommendation for you** — a direct, personalised pick based on the parent's lifestyle and budget, with a one-sentence reason why`

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { products, filters, category } = req.body || {}

  // Basic validation
  if (!products || !Array.isArray(products) || products.length < 2) {
    return res.status(400).json({ error: 'Please select at least 2 products to compare.' })
  }

  // Build a clear, structured prompt from the user's data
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

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: userMessage },
      ],
    })

    const comparison = message.content[0]?.text || ''
    return res.status(200).json({ comparison })

  } catch (err) {
    console.error('Anthropic API error:', err)

    // Return a useful error message without leaking internal details
    const status = err.status || 500
    const message =
      status === 401 ? 'API key is invalid or missing. Check your ANTHROPIC_API_KEY environment variable.' :
      status === 429 ? 'Too many requests. Please wait a moment and try again.' :
      'Unable to generate comparison right now. Please try again in a few seconds.'

    return res.status(status).json({ error: message })
  }
}
