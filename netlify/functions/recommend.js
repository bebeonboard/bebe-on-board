/**
 * netlify/functions/recommend.js
 *
 * Netlify serverless function — proxies stroller advisor requests to the
 * Anthropic API. ANTHROPIC_API_KEY is stored as a Netlify environment
 * variable and is never exposed to the browser.
 *
 * Endpoint (via netlify.toml redirect): POST /api/recommend
 * Body:    { prompt: "..." }
 * Returns: full Anthropic API response JSON
 *
 * Note: requires node-fetch v2 (CommonJS). If deploying on Node 18+,
 * you can replace require('node-fetch') with the native global fetch.
 */

const fetch = require('node-fetch');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { prompt } = JSON.parse(event.body);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  const data = await response.json();
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
};
