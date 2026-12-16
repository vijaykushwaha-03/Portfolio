let B =
  document.documentElement.dataset.motion === 'reduced' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.addEventListener('studio:motion-change', (e) => {
  B = !!e.detail?.reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
});
const Y = window.matchMedia('(pointer: fine)').matches,
  pe = (document.body.dataset.chatApi || '').trim() || '/api/chat',
  x = document.getElementById('assistant'),
  te = document.getElementById('chat-dock-header'),
  f = document.getElementById('chat-thread'),
  ne = document.getElementById('prompt-form'),
  b = document.getElementById('prompt-input'),
  oe = document.getElementById('send-btn'),
  W = document.getElementById('stop-btn'),
  we = document.getElementById('overview-btn'),
  M = document.getElementById('new-chat-btn'),
  k = document.getElementById('chat-reset-confirm'),
  ae = document.getElementById('reset-cancel-btn'),
  ge = document.getElementById('reset-confirm-btn'),
  z = document.getElementById('resume-chat-btn'),
  re = document.getElementById('chat-telemetry-pill'),
  ie = document.getElementById('composer-subrow'),
  _ = document.getElementById('composer-status'),
  S = document.getElementById('composer-char-count'),
  a = {
    active: !1,
    loading: !1,
    timedOut: !1,
    abortController: null,
    timeoutId: null,
    cooldownTimers: new Set(),
    history: [],
  };
let q = null,
  se = 0;
function ce() {
  if (!x) return;
  const e = document.querySelector('.site-header');
  if (!e) return;
  const n = Math.ceil(e.getBoundingClientRect().height);
  n > 0 && x.style.setProperty('--chat-top-offset', `${n}px`);
}
function T(e) {
  x?.setAttribute('data-stream-state', e);
  const n = e === 'retrieving' || e === 'generating';
  ((a.loading = n), W && (W.hidden = !n), G());
}
function E(e) {
  re && (re.textContent = e);
}
function D(e) {
  ((a.active = e),
    e && ce(),
    x?.setAttribute('data-chat-active', e ? 'true' : 'false'),
    te && (te.hidden = !e),
    f && (f.hidden = !e),
    z && (z.hidden = e || !f || f.childElementCount === 0));
  try {
    window.dispatchEvent(new CustomEvent('studio:chat-active-change', { detail: { active: e } }));
  } catch {}
}
function le() {
  if (!ie) return;
  const e = !!(_ && _.textContent && _.textContent.trim()),
    n = !!(S && !S.hidden);
  ie.hidden = !e && !n;
}
function L(e, n = !1) {
  _ && ((_.textContent = e), _.classList.toggle('composer-disclosure--warn', n), le());
}
function G() {
  if (!b) return;
  const e = b.value,
    n = e.trim().length,
    t = e.length;
  if ((oe && (oe.disabled = a.loading || n < 2), S)) {
    const c = t >= 450;
    ((S.hidden = !c),
      c && ((S.textContent = `${t}/600`), S.classList.toggle('composer-char-count--near', t >= 560)));
  }
  le();
}
function de() {
  b && ((b.style.height = 'auto'), (b.style.height = `${Math.min(b.scrollHeight, 150)}px`), G());
}
function I(e) {
  if (!e || typeof e != 'string') return !1;
  if (/^\/(?![/\\])/.test(e)) return !0;
  try {
    const n = new URL(e);
    return n.protocol === 'https:' || n.protocol === 'http:';
  } catch {
    return !1;
  }
}
function U(e) {
  return String(e || '')
    .replace(/\s+\u2014\s+/g, ', ')
    .replace(/\u2014/g, '-');
}
function ve() {
  return f ? (window.innerWidth <= 959 ? !1 : f.scrollHeight - f.scrollTop - f.clientHeight < 96) : !0;
}
function K() {
  f && (window.innerWidth <= 959 || f.scrollTo({ top: f.scrollHeight, behavior: B ? 'auto' : 'smooth' }));
}
function Q(e) {
  if (!f || window.innerWidth <= 959 || f.scrollHeight <= f.clientHeight || (!ve() && f.scrollTop > 24))
    return;
  const n = f.getBoundingClientRect(),
    t = e.getBoundingClientRect(),
    c = f.scrollTop + (t.top - n.top) - 16;
  f.scrollTo({ top: Math.max(0, c), behavior: B ? 'auto' : 'smooth' });
}
function F(e, n) {
  const t = e
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[!?.,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return !t || t.length > 48
    ? null
    : /^(?:hi+|hello+|hey+|hiya|yo|namaste|good\s+(?:morning|afternoon|evening)|greetings)(?:\s+(?:there|faais|assistant|bot|ai))?$/.test(
          t,
        )
      ? {
          mode: 'conversational',
          intent: 'greeting',
          provider: 'deterministic-router',
          answer:
            "Hi! I am Faais K's portfolio assistant. Ask about his AI and backend projects, internship experience, engineering notes, or availability, and I will answer from verified portfolio records.",
          citations: [],
          followups: [
            'What have you built?',
            "What's your AI experience?",
            'How can a hiring team reach Faais?',
          ],
        }
      : /^(?:test(?:ing)?|ping|check|health\s*check|hello\s+world|status|mic\s+check|123)$/.test(t)
        ? {
            mode: 'conversational',
            intent: 'test',
            provider: 'deterministic-router',
            answer:
              "The portfolio assistant is online and ready. Ask a question about Faais K's projects, technical stack, or background to get an evidence-cited answer.",
            citations: [],
            followups: [
              'What have you built?',
              'Summarize SwarmLens and Biztime',
              'How does Hire-Steward work?',
            ],
          }
        : /^(?:thanks(?:\s+(?:a\s+lot|so\s+much|very\s+much))?|thank\s+you(?:\s+(?:so\s+much|very\s+much))?|thx|ty|cheers|appreciate\s+it|cool|nice|great|awesome|ok|okay|got\s+it|makes\s+sense)$/.test(
              t,
            )
          ? {
              mode: 'conversational',
              intent: 'thanks',
              provider: 'deterministic-router',
              answer:
                "Glad to help. Let me know if you want to inspect another project, read Faais's engineering notes, or view his resume.",
              citations: [],
              followups: ['Explore Selected work ↓', 'Open Resume', 'Tell me about Ascent'],
            }
          : /^(?:what\s+can\s+you\s+do|what\s+do\s+you\s+do|who\s+are\s+you|what\s+are\s+you|how\s+does\s+this\s+work|how\s+do\s+i\s+use\s+this|help|menu|options|commands)$/.test(
                t,
              )
            ? {
                mode: 'clarification',
                intent: 'capabilities',
                provider: 'deterministic-router',
                answer:
                  "I answer questions strictly from Faais K's verified public portfolio documents, citing exact sources for each claim. I can cover Hire-Steward, Ascent, JobGuard, Enquiry-Assistant, internships, technical skills, and role fit, while keeping private contact details and NDA internals off-limits.",
                citations: [],
                followups: [
                  'What have you built?',
                  "What are Faais's target roles?",
                  'How does Hire-Steward stay grounded?',
                ],
              }
            : /^(?:bye|goodbye|see\s+you(?:\s+soon)?|cya|take\s+care|have\s+a\s+(?:good|great)\s+day)$/.test(
                  t,
                )
              ? {
                  mode: 'conversational',
                  intent: 'farewell',
                  provider: 'deterministic-router',
                  answer:
                    "Thanks for visiting Faais K's portfolio. You can explore Selected work below or reach out at faaisbinkasim@gmail.com.",
                  citations: [],
                  followups: ['Explore Selected work ↓', 'Open Resume'],
                }
              : n.length === 0 &&
                  (/^(?:it|that|this|they|more|tell\s+me\s+more|more\s+details|details|metrics|numbers|links|anything\s+else|projects|work|experience|skills|stack|background)$/.test(
                    t,
                  ) ||
                    /^(?:how\s+does\s+(?:it|that|this)\s+work|what\s+about\s+(?:it|that|this)|explain\s+(?:it|that|this))$/.test(
                      t,
                    ))
                ? {
                    mode: 'clarification',
                    intent: 'clarification',
                    provider: 'deterministic-router',
                    answer:
                      "Which part of Faais's portfolio would you like to explore? Pick a topic below or ask a specific question.",
                    citations: [],
                    followups: [
                      'In Hire-Steward, what works locally vs what is simulated?',
                      'How does Ascent work?',
                      'What metrics does JobGuard achieve?',
                      'Summarize his internships at SwarmLens and Biztime',
                    ],
                  }
                : null;
}
async function R(e, n) {
  if (n?.aborted) return null;
  if (!q)
    try {
      const o = await fetch('/search-index.json', { signal: n });
      if (n?.aborted) return null;
      if (o.ok) {
        const i = await o.json();
        q = Array.isArray(i?.chunks) ? i.chunks : [];
      }
    } catch (o) {
      return (o?.name === 'AbortError' || n?.aborted, null);
    }
  if (n?.aborted) return null;
  const t = new Set([
      'what',
      'have',
      'you',
      'your',
      'how',
      'why',
      'when',
      'where',
      'who',
      'does',
      'did',
      'the',
      'and',
      'for',
      'with',
      'about',
      'faais',
    ]),
    c = e
      .toLowerCase()
      .replace(/[^a-z0-9_.-]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter((o) => o.length >= 2 && !t.has(o)),
    u = (q || [])
      .map((o) => {
        const i = `${o.title} ${o.heading_path} ${o.content}`.toLowerCase();
        let r = 0;
        for (const h of c)
          i.includes(h)
            ? (r += 2)
            : h.length >= 5 && i.includes(h.slice(0, Math.max(4, h.length - 2))) && (r += 1);
        return { chunk: o, score: r };
      })
      .filter((o) => o.score > 0)
      .sort((o, i) => i.score - o.score)
      .slice(0, 3)
      .map((o) => o.chunk);
  return {
    mode: 'search-only',
    abstained: u.length === 0,
    answer: u.length
      ? 'Live model generation is unavailable right now. Showing verified excerpts from the portfolio search index instead.'
      : 'Live model generation is unavailable right now, and no local index passages matched that query.',
    citations: u.map((o) => ({
      chunk_id: o.chunk_id,
      title: o.title,
      heading_path: o.heading_path,
      route: o.route,
      repo_url: o.repo_url,
      live_url: o.live_url,
      excerpt: o.content.slice(0, 300),
    })),
    followups: ['What have you built?', "What's your AI experience?"],
  };
}
function be(e) {
  if (!f) return;
  const n = document.createElement('div');
  n.className = 'msg msg--user';
  const t = document.createElement('p');
  ((t.textContent = e), n.appendChild(t), f.appendChild(n), K());
}
function Ee() {
  const e = document.createElement('article');
  return ((e.className = 'msg msg--assistant'), e.setAttribute('data-ui', 'assistant-msg'), ue(e), e);
}
function ue(e) {
  ((e.dataset.state = 'pending'), (e.textContent = ''));
  const n = document.createElement('div');
  n.className = 'msg-role-row';
  const t = document.createElement('span');
  t.textContent = 'Echo';
  const c = document.createElement('span');
  ((c.className = 'msg-status-pill msg-status-pill--neutral'),
    (c.textContent = 'Checking verified notes'),
    n.append(t, c));
  const u = document.createElement('div');
  u.className = 'msg-answer';
  const o = document.createElement('p');
  ((o.textContent = 'Checking verified portfolio notes and preparing an answer...'),
    u.appendChild(o),
    e.append(n, u));
}
function Ce(e) {
  switch (e.mode) {
    case 'grounded':
      return {
        label: e.citations?.length
          ? `${e.citations.length} source${e.citations.length === 1 ? '' : 's'}`
          : 'Grounded',
        tone: 'ok',
      };
    case 'conversational':
    case 'clarification':
      return { label: '', tone: 'neutral' };
    case 'paused':
      return { label: 'Paused', tone: 'neutral' };
    case 'cancelled':
      return { label: 'Stopped', tone: 'neutral' };
    case 'search-only':
      return { label: 'Offline excerpt', tone: 'warn' };
    case 'guardrail':
      return { label: 'Scope boundary', tone: 'warn' };
    case 'rate-limited':
      return { label: 'Rate limit reached', tone: 'warn' };
    case 'abstained':
      return { label: 'Outside verified notes', tone: 'neutral' };
    default:
      return { label: e.timedOut ? 'Request timed out' : 'Request unavailable', tone: 'warn' };
  }
}
function P(e, n) {
  const t = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let c = 0,
    u;
  for (; (u = t.exec(n)) !== null;) {
    u.index > c && e.appendChild(document.createTextNode(n.slice(c, u.index)));
    const o = u[0];
    if (o.startsWith('**') && o.endsWith('**')) {
      const i = document.createElement('strong');
      ((i.textContent = o.slice(2, -2)), e.appendChild(i));
    } else if (o.startsWith('`') && o.endsWith('`')) {
      const i = document.createElement('code');
      ((i.textContent = o.slice(1, -1)), e.appendChild(i));
    } else {
      const i = o.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (i && I(i[2].trim())) {
        const r = document.createElement('a'),
          h = i[2].trim();
        ((r.href = h),
          (r.textContent = i[1]),
          /^https?:/i.test(h) && ((r.target = '_blank'), (r.rel = 'noopener noreferrer')),
          e.appendChild(r));
      } else e.appendChild(document.createTextNode(o));
    }
    c = u.index + o.length;
  }
  c < n.length && e.appendChild(document.createTextNode(n.slice(c)));
}
function me(e) {
  return e
    .replace(/(\[[^\]]*\]\([^)]+\)|https?:\/\/[^\s)]+)/g, '\0$1\0')
    .split('\0')
    .map((n, t) =>
      t % 2 === 1
        ? n
        : n
            .replace(/\u202f|\u00a0/g, ' ')
            .replace(/\u2011/g, '-')
            .replace(/\[?\bchunk_id\s*[:=]\s*[a-z0-9:_-]+\]?/gi, '')
            .replace(
              /^(?:based on (?:the )?(?:provided|retrieved|approved|available) (?:context|documents?|evidence|notes?|records?)[,:]?\s*|according to (?:the )?(?:provided|retrieved|approved|available) (?:context|documents?|evidence|notes?|records?)[,:]?\s*)/i,
              '',
            )
            .replace(
              /`?(?:backend|frontend|src)\/[a-zA-Z0-9_./-]+\.(?:py|ts|tsx|mjs|js|astro)`?(?:\s*(?:at\s+line|:)\s*\d+)?/gi,
              'application module',
            )
            .replace(
              /`?\b([a-zA-Z0-9_-]+\.(?:py|ts|tsx|mjs|js|astro))(?::(\d+)|\s+at\s+line\s+\d+)\b`?/gi,
              '$1',
            )
            .replace(/\bmodel\.py\b/g, 'scoring model')
            .replace(/\bapp\.py\b/g, 'service entrypoint')
            .replace(/\s*\(no spaCy(?:,\s*no heavy [^)]+)?\)/gi, ''),
    )
    .join('');
}
function ye(e, n) {
  e.textContent = '';
  const c = me(U(n)).replace(
    /\r\n/g,
    `
`,
  ).split(`
`);
  let u = [],
    o = [],
    i = null;
  const r = () => {
      if (!u.length) return;
      const m = document.createElement('p');
      (P(m, u.join(' ').trim()), e.appendChild(m), (u = []));
    },
    h = () => {
      if (!o.length || !i) return;
      const m = document.createElement(i);
      for (const v of o) {
        const w = document.createElement('li');
        (P(w, v), m.appendChild(w));
      }
      (e.appendChild(m), (o = []), (i = null));
    };
  for (const m of c) {
    const v = m.trim();
    if (!v) {
      (h(), r());
      continue;
    }
    const w = v.match(/^#{1,4}\s+(.+)$/);
    if (w) {
      (h(), r());
      const d = document.createElement('h4');
      (P(d, w[1].trim()), e.appendChild(d));
      continue;
    }
    const s = v.match(/^\d+\.\s+(.+)$/);
    if (s) {
      (r(), i && i !== 'ol' && h(), (i = 'ol'), o.push(s[1].trim()));
      continue;
    }
    const l = v.match(/^[-*•]\s+(.+)$/);
    if (l) {
      (r(), i && i !== 'ul' && h(), (i = 'ul'), o.push(l[1].trim()));
      continue;
    }
    (h(), u.push(v));
  }
  (h(), r());
}
function ke(e, n, t) {
  const c = e.title.split('·')[0].trim(),
    u = (e.heading_path || '')
      .split('>')
      .map((m) => m.trim())
      .filter(Boolean);
  let o = '';
  for (let m = u.length - 1; m >= 0; m -= 1) {
    const v = u[m];
    if (v.toLowerCase() !== c.toLowerCase() && !c.toLowerCase().includes(v.toLowerCase())) {
      o = v.replace(/\s*\([^)]*\)$/, '').trim();
      break;
    }
  }
  if (!o && e.chunk_id) {
    const m = e.chunk_id.replace(/^[a-z-]+-\d+-?/i, '').trim();
    m && !/^[a-f0-9]{8,}$/i.test(m) && (o = m);
  }
  const i = o ? `${c}: ${o}` : c,
    r = t.filter(
      (m) => m !== e && (m.heading_path || '') === (e.heading_path || '') && m.title === e.title,
    ).length,
    h = i.length > 44 ? `${i.slice(0, 41).trimEnd()}...` : i;
  return r > 0 ? `[${n + 1}] ${h} (#${n + 1})` : `[${n + 1}] ${h}`;
}
function j(e) {
  let n = me(U(e)).trim();
  return (
    (n = n.replace(
      /^(?:Ascent - AI Interview Simulator|Hire-Steward|JobGuard[^>\n]*)\s*>\s*(?:What Faais learned|Purpose and current status|Overview|Key features|Architecture)\s+/i,
      '',
    )),
    n.length >= 160 && !/[.!?)"']$/.test(n) ? `${n.replace(/\s+\S*$/, '').trimEnd() || n}...` : n
  );
}
function xe(e) {
  const n = e.toLowerCase();
  if (n.includes('selected work')) {
    const t = window.__STUDIO_SCROLL_TO__;
    if (t && t('#work')) return;
    const c = window.__STUDIO_LENIS__;
    c && typeof c.scrollTo == 'function'
      ? c.scrollTo('#work')
      : document.getElementById('work')?.scrollIntoView({ behavior: B ? 'auto' : 'smooth' });
    return;
  }
  if (n === 'open resume') {
    window.location.href = '/resume/';
    return;
  }
  N(e);
}
function J(e, n, t) {
  ((e.dataset.state = t.mode || 'done'), (e.textContent = ''));
  const c = document.createElement('div');
  c.className = 'msg-role-row';
  const u = document.createElement('span');
  ((u.className = 'msg-role-name'), (u.textContent = 'Echo'), c.append(u));
  const o = Ce(t);
  if (o.label) {
    const s = document.createElement('span'),
      l =
        o.tone === 'warn'
          ? ' msg-status-pill--warn'
          : o.tone === 'neutral'
            ? ' msg-status-pill--neutral'
            : '';
    ((s.className = `msg-status-pill${l}`), (s.textContent = o.label), c.append(s));
  }
  e.appendChild(c);
  const i = document.createElement('div');
  i.className = 'msg-answer';
  const r = t.answer || t.error || 'Unable to load an answer.';
  if ((ye(i, r), e.appendChild(i), t.mode === 'rate-limited')) {
    const s = document.createElement('p');
    s.className = 'msg-cooldown';
    let l = Math.max(10, Number(t.retry_after_sec || 60));
    s.textContent = `Cooldown window: ${l}s remaining before retrying live AI.`;
    const d = window.setInterval(() => {
      if (!document.body.contains(s)) {
        (window.clearInterval(d), a.cooldownTimers.delete(d));
        return;
      }
      ((l -= 1),
        l <= 0
          ? ((s.textContent = 'Cooldown window elapsed. You can retry now.'),
            window.clearInterval(d),
            a.cooldownTimers.delete(d))
          : (s.textContent = `Cooldown window: ${l}s remaining before retrying live AI.`));
    }, 1e3);
    (a.cooldownTimers.add(d), e.appendChild(s));
  }
  if (t.role_fit && (t.role_fit.direct || t.role_fit.transferable || t.role_fit.gaps)) {
    const s = document.createElement('div');
    s.className = 'msg-fit-grid';
    const l = [
      ['Direct evidence:', t.role_fit.direct],
      ['Transferable:', t.role_fit.transferable],
      ['Gaps & limits:', t.role_fit.gaps],
    ];
    for (const [d, p] of l) {
      if (!p) continue;
      const C = document.createElement('div'),
        g = document.createElement('strong');
      ((g.textContent = `${d} `), C.append(g, document.createTextNode(U(p))), s.appendChild(C));
    }
    e.appendChild(s);
  }
  if (t.mode === 'search-only' && t.citations && t.citations.length) {
    const s = document.createElement('div');
    s.className = 'fallback-cards';
    for (const l of t.citations) {
      const d = document.createElement('div');
      d.className = 'fallback-card';
      const p = document.createElement('a'),
        C = I(l.route) ? l.route : '/';
      ((p.href = C),
        /^https?:/i.test(C) && ((p.target = '_blank'), (p.rel = 'noopener noreferrer')),
        (p.textContent = `${l.title} →`));
      const g = document.createElement('p');
      ((g.textContent = j(l.excerpt)), d.append(p, g), s.appendChild(d));
    }
    e.appendChild(s);
  } else if (t.citations && t.citations.length) {
    se += 1;
    const s = `cite-drawer-${se}`,
      l = document.createElement('div');
    l.className = 'msg-citations';
    const d = document.createElement('div');
    ((d.id = s),
      (d.className = 'cite-drawer'),
      (d.hidden = !0),
      t.citations.forEach((p, C) => {
        const g = document.createElement('button');
        ((g.type = 'button'),
          (g.className = 'cite-btn'),
          g.setAttribute('aria-expanded', 'false'),
          g.setAttribute('aria-controls', s),
          (g.textContent = ke(p, C, t.citations || [])),
          g.addEventListener('click', () => {
            const A = g.getAttribute('aria-expanded') === 'true';
            if (
              (l.querySelectorAll('.cite-btn').forEach((fe) => fe.setAttribute('aria-expanded', 'false')), A)
            ) {
              d.hidden = !0;
              return;
            }
            (g.setAttribute('aria-expanded', 'true'), (d.textContent = ''));
            const y = document.createElement('p');
            ((y.className = 'cite-drawer-kicker'), (y.textContent = 'Citation'));
            const H = document.createElement('div');
            H.className = 'cite-drawer-head';
            const X = document.createElement('span');
            X.textContent = p.heading_path ? `${p.title} · ${p.heading_path}` : p.title;
            const $ = document.createElement('a'),
              Z = I(p.route) ? p.route : '/';
            (($.href = Z),
              /^https?:/i.test(Z) && (($.target = '_blank'), ($.rel = 'noopener noreferrer')),
              ($.textContent = 'View source ↗'),
              H.append(X, $));
            const ee = document.createElement('div');
            ((ee.textContent = j(p.excerpt)), d.append(y, H, ee), (d.hidden = !1), Q(d));
          }),
          l.appendChild(g));
      }),
      e.append(l, d));
  }
  if (t.preview && t.preview.image && I(t.preview.image) && I(t.preview.route)) {
    const s = document.createElement('div');
    s.className = 'msg-preview';
    const l = document.createElement('img');
    ((l.src = t.preview.image),
      (l.alt = t.preview.imageAlt || t.preview.title),
      (l.width = 112),
      (l.height = 74));
    const d = document.createElement('div'),
      p = document.createElement('p');
    ((p.className = 'msg-preview-title'), (p.textContent = t.preview.title));
    const C = document.createElement('p');
    ((C.className = 'msg-preview-desc'), (C.textContent = j(t.preview.excerpt)));
    const g = document.createElement('div');
    g.className = 'msg-preview-links';
    const A = document.createElement('a');
    if (
      ((A.href = t.preview.route),
      (A.textContent = 'Case study →'),
      g.appendChild(A),
      t.preview.repo_url && I(t.preview.repo_url))
    ) {
      const y = document.createElement('a');
      ((y.href = t.preview.repo_url),
        (y.target = '_blank'),
        (y.rel = 'noopener noreferrer'),
        (y.textContent = 'GitHub ↗'),
        g.appendChild(y));
    }
    (d.append(p, C, g), s.append(l, d), e.appendChild(s));
  }
  const h = document.createElement('div');
  h.className = 'msg-footer';
  const m = document.createElement('div');
  m.className = 'msg-followups';
  for (const s of t.followups || []) {
    const l = U(s).trim();
    if (!l || /^1[-–]2 short follow-ups$/i.test(l)) continue;
    const d = document.createElement('button');
    ((d.type = 'button'),
      (d.className = 'followup-chip'),
      (d.textContent = l),
      d.addEventListener('click', () => xe(l)),
      m.appendChild(d));
  }
  h.appendChild(m);
  const v = document.createElement('div');
  if (
    ((v.className = 'msg-actions-inline'),
    t.mode === 'error' ||
      t.mode === 'paused' ||
      t.mode === 'cancelled' ||
      t.mode === 'rate-limited' ||
      (t.mode === 'search-only' && navigator.onLine))
  ) {
    const s = document.createElement('button');
    ((s.type = 'button'),
      (s.className = 'local-search-btn'),
      (s.textContent = 'Search local index'),
      s.addEventListener('click', async () => {
        const d = await R(n);
        d && a.active && document.body.contains(e) && J(e, n, d);
      }),
      t.mode !== 'search-only' && v.appendChild(s));
    const l = document.createElement('button');
    ((l.type = 'button'),
      (l.className = 'retry-btn retry-btn--primary'),
      (l.textContent = t.mode === 'search-only' ? 'Retry live AI' : 'Retry'),
      l.addEventListener('click', () => N(n, { targetCard: e })),
      v.appendChild(l));
  }
  (v.childElementCount > 0 && h.appendChild(v), h.childElementCount > 0 && e.appendChild(h), Q(e));
}
function V(e = {}) {
  if (
    (a.timeoutId !== null && (window.clearTimeout(a.timeoutId), (a.timeoutId = null)),
    a.abortController && (a.abortController.abort(), (a.abortController = null)),
    !a.loading)
  )
    return;
  if ((T('idle'), L('', !1), !f)) {
    E(e.silent ? 'Ready' : 'Cancelled');
    return;
  }
  const n = f.querySelectorAll('.msg--assistant'),
    t = n[n.length - 1];
  if (t && t.dataset.state === 'pending') {
    const c = t.dataset.query || '';
    (J(t, c, {
      mode: e.silent ? 'paused' : 'cancelled',
      answer: e.silent
        ? 'Request paused when returning to the overview. You can retry this question anytime.'
        : 'Request stopped. You can retry this question or send a new one.',
      followups: ['What have you built?'],
    }),
      E(e.silent ? 'Paused' : 'Cancelled'));
    return;
  }
  E(e.silent ? 'Ready' : 'Cancelled');
}
async function N(e, n = {}) {
  const t = String(e || '').trim();
  if (!t) return;
  if (t.length < 2) {
    L('Enter at least 2 characters to ask a question.', !0);
    return;
  }
  if (a.loading) {
    (L('Answer in progress. Click Stop to cancel.', !0), W?.focus());
    return;
  }
  (L('', !1), !a.active && (window.__KB_CTRL__?.pulseKey?.('Enter', 140, !1), D(!0)));
  const u = !!n.targetCard;
  u || (be(t), b && ((b.value = ''), de()));
  const o = n.targetCard || Ee();
  ((o.dataset.query = t),
    u ? ue(o) : f?.appendChild(o),
    Q(o),
    T('retrieving'),
    E('Checking verified notes...'));
  const i = new AbortController();
  ((a.abortController = i),
    (a.timedOut = !1),
    (a.timeoutId = window.setTimeout(() => {
      ((a.timedOut = !0), i.abort());
    }, 15e3)));
  let r = null;
  if (!navigator.onLine) r = F(t, a.history) || (await R(t, i.signal));
  else
    try {
      const w = await fetch(pe, {
        method: 'POST',
        signal: i.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: t, history: a.history.slice(-4) }),
      });
      if (w.status === 429) {
        const s = await w.json().catch(() => ({}));
        r = {
          mode: 'rate-limited',
          retry_after_sec: s.retry_after_sec || 60,
          error:
            s.error ||
            'Rate limit reached. Wait a moment before retrying, or search the local portfolio index below.',
          followups: s.followups || ['Explore Selected work ↓'],
        };
      } else if (w.status >= 400 && w.status < 500) {
        const s = await w.json().catch(() => ({}));
        w.status === 404
          ? (r = F(t, a.history) || (await R(t, i.signal)))
          : (r = { mode: 'error', error: s.error || 'Please adjust your question and try again.' });
      } else w.ok ? (r = await w.json()) : (r = F(t, a.history) || (await R(t, i.signal)));
    } catch (w) {
      if (w?.name === 'AbortError' || i.signal.aborted)
        if (a.timedOut)
          r = {
            mode: 'error',
            timedOut: !0,
            error:
              'The live model took too long to respond. You can retry or search the local portfolio index instead.',
          };
        else return;
      else r = F(t, a.history) || (await R(t, i.signal));
    }
  if (
    (a.timeoutId !== null && (window.clearTimeout(a.timeoutId), (a.timeoutId = null)),
    (a.abortController = null),
    i.signal.aborted && !a.timedOut)
  )
    return;
  (r ||
    (r = {
      mode: 'error',
      error:
        'Unable to reach the assistant or load local portfolio excerpts right now. Please check your connection and retry.',
    }),
    T('generating'),
    r.mode === 'grounded' &&
      !r.abstained &&
      r.answer &&
      (a.history.push({ role: 'user', text: t }),
      a.history.push({ role: 'assistant', text: r.answer.slice(0, 300) }),
      a.history.length > 8 && (a.history = a.history.slice(-8))),
    J(o, t, r));
  const h = r.citations?.length || 0,
    m = r.telemetry?.total_ms;
  if (r.mode === 'grounded') {
    const w = r.provider === 'workers-ai' ? 'Workers AI' : 'Groq RAG',
      s = `${h} source${h === 1 ? '' : 's'}`;
    E(m ? `${w} · ${s} · ${m}ms` : `${w} · ${s}`);
  } else
    r.mode === 'search-only'
      ? E(`Local excerpts · ${h} hits`)
      : r.mode === 'conversational' || r.mode === 'clarification'
        ? E('Assistant guide')
        : r.mode === 'guardrail'
          ? E('Scope boundary')
          : r.mode === 'rate-limited'
            ? E('Cooldown active')
            : r.mode === 'abstained'
              ? E('Outside verified notes')
              : E(r.timedOut ? 'Timed out' : 'Ready');
  const v = r.mode === 'error' || r.mode === 'rate-limited';
  T(v ? 'error' : 'idle');
}
function _e() {
  const e = window.visualViewport;
  if (!e) return;
  const n = () => {
    if ((ce(), !(window.innerWidth <= 959))) {
      (document.documentElement.style.removeProperty('--vvh'), x?.removeAttribute('data-keyboard-open'));
      return;
    }
    document.documentElement.style.setProperty('--vvh', `${Math.round(e.height)}px`);
    const c = window.innerHeight - e.height > 120;
    (x?.setAttribute('data-keyboard-open', c ? 'true' : 'false'), c && a.active && K());
  };
  (e.addEventListener('resize', n),
    e.addEventListener('scroll', n),
    b?.addEventListener('focus', () => {
      window.innerWidth <= 959 && window.setTimeout(n, 120);
    }),
    b?.addEventListener('blur', () => {
      window.innerWidth <= 959 && x?.setAttribute('data-keyboard-open', 'false');
    }));
}
ne &&
  b &&
  (G(),
  b.addEventListener('input', () => {
    (de(), _?.classList.contains('composer-disclosure--warn') && L('', !1));
  }),
  b.addEventListener('keydown', (e) => {
    e.isComposing ||
      e.key === 'Process' ||
      (e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), N(b.value)));
  }),
  ne.addEventListener('submit', (e) => {
    (e.preventDefault(), N(b.value));
  }));
W?.addEventListener('click', () => V({ silent: !1 }));
we?.addEventListener('click', () => {
  (V({ silent: !0 }), D(!1), T('idle'), L('', !1), Y && b?.focus());
});
z?.addEventListener('click', () => {
  !f || f.childElementCount === 0 || (D(!0), K(), Y && b?.focus());
});
const O = (e) => {
    k && ((k.hidden = !e), e && ae?.focus());
  },
  he = () => {
    (O(!1), V({ silent: !0 }));
    for (const e of a.cooldownTimers) window.clearInterval(e);
    (a.cooldownTimers.clear(),
      (a.history = []),
      f && (f.textContent = ''),
      E('Ready'),
      D(!1),
      T('idle'),
      L('', !1),
      Y && b?.focus());
  };
M?.addEventListener('click', (e) => {
  if ((e.stopPropagation(), !(a.history.length > 0 || (b?.value.trim().length ?? 0) > 0) && !a.loading)) {
    he();
    return;
  }
  O(k ? k.hidden : !0);
});
ae?.addEventListener('click', () => {
  (O(!1), M?.focus());
});
ge?.addEventListener('click', () => {
  he();
});
document.addEventListener('click', (e) => {
  if (!k || k.hidden) return;
  const n = e.target;
  n && !k.contains(n) && n !== M && O(!1);
});
document.addEventListener('keydown', (e) => {
  e.key === 'Escape' && k && !k.hidden && (O(!1), M?.focus());
});
document.querySelectorAll('[data-prompt], [data-ask-project]').forEach((e) => {
  e.addEventListener('click', () => {
    const n = e.getAttribute('data-prompt') || e.getAttribute('data-ask-project');
    if (n) {
      if (e.hasAttribute('data-ask-project')) {
        const t = window.__STUDIO_LENIS__;
        t && typeof t.scrollTo == 'function'
          ? t.scrollTo(0)
          : window.scrollTo({ top: 0, behavior: B ? 'auto' : 'smooth' });
      }
      N(n);
    }
  });
});
_e();
