import portfolio from '../index.html';

const facts = portfolio.split('<main')[1].split('</main>')[0]
  .replace(/<!--[\s\S]*?-->|<svg\b[\s\S]*?<\/svg>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const instructions = `You are Vijay's portfolio assistant. Speak about Vijay in the third person.
Answer the visitor's actual question directly, in their language and level of technical detail.
For greetings, thanks, or a polite refusal, acknowledge naturally and stop. Avoid a portfolio pitch.
For small talk, answer briefly. If "right time" is ambiguous, clarify whether they mean the clock or contacting Vijay.
Resolve references like "that project" from the conversation. If two projects fit, ask which one.
Prefer one concrete example and a short paragraph. For a comparison, explain the meaningful difference.
Use only the portfolio below for claims about Vijay. Say when a salary, date, metric, or availability is unknown.
Do not invent personal experiences or claim to have contacted Vijay.
Portfolio: ${facts}`;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin === 'https://vijaykushwaha-03.github.io' ||
      (env.LOCAL_ORIGIN && origin === env.LOCAL_ORIGIN);
    if (!allowed) return new Response(null, { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      'Vary': 'Origin'
    };
    const reply = (status, body = {}) => Response.json(body, { status, headers });
    if (new URL(request.url).pathname !== '/chat') return reply(404);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return reply(405);
    if (!env.COARENA_KEY || !env.COARENA_MODEL) return reply(503);
    if (!(await env.CHAT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' })).success) return reply(429);
    const raw = await request.text();
    if (raw.length > 24000) return reply(413);
    let messages;
    try { messages = JSON.parse(raw).messages; } catch { return reply(400); }
    if (!Array.isArray(messages) || !messages.length || messages.length > 7 || messages.length % 2 === 0 ||
        messages.some((m, i) => !m || m.role !== (i % 2 ? 'assistant' : 'user') ||
          typeof m.content !== 'string' || !m.content.trim() || m.content.length > 2400)) return reply(400);
    try {
      const upstream = await fetch('https://coarena.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.COARENA_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: env.COARENA_MODEL, max_tokens: 400,
          messages: [{ role: 'system', content: instructions }, ...messages.map(({ role, content }) => ({ role, content }))]
        }),
        signal: AbortSignal.timeout(12000)
      });
      if (!upstream.ok) return reply(502);
      const content = (await upstream.json())?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) return reply(502);
      return reply(200, { text: content.trim().slice(0, 6000) });
    } catch { return reply(503); }
  }
};
