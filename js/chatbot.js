/**
 * Vijay AI Assistant — HR-First Personalized Career & Freelance Concierge
 * Powered by Coarena Model API (https://coarena.ai/api/v1) with strict resume grounding,
 * inline HR Resume Packs, Email Notification dispatch (FormSubmit + mailto fallback),
 * Coarena reply rating (/v1/feedback), and offline local RAG fallback.
 */
(function () {
  const COARENA_BASE = 'https://coarena.ai/api/v1';
  const COARENA_KEY = 'coa_4effbae2c3d23991b6bd46d98a3167a1';
  const COARENA_MODELS = ['deepseek-v4-1-flash-1017', 'gemini-3-8-flash'];
  const OWNER_EMAIL = 'vijaykushwaha86885@gmail.com';
  const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

  const SYSTEM_PROMPT = [
    "You are Vijay Kushwaha's warm, articulate, trustworthy AI portfolio concierge.",
    'Primary goal: help HR recruiters, hiring managers, engineering leads, and freelance/startup founders evaluate how Vijay can help them, in clear human language.',
    'STRICT TRUTHFULNESS RULES — ONLY use facts listed below. Never invent companies, metrics, dates, or fake projects:',
    '- Identity: Vijay Kushwaha, AI / ML Engineer based in Ahmedabad, Gujarat, India.',
    '- Current Role (Company): Associate JR AI / ML Developer at Vrinsoft Technology Pvt. Ltd., Ahmedabad (Aug 2025 – Present).',
    '- Previous Role (Company): Software Engineer Trainee (Python Backend) at Wisenetic Solutions, Ahmedabad (Jan 2025 – Jul 2025, 7 months).',
    '- Education: MCA from LJ University, Ahmedabad (2025, CGPA 7.49); BCA from President Institute, Ahmedabad (2023, CGPA 7.52).',
    '- Production Company Projects (worked at Vrinsoft at production level):',
    '  1. Storm AI: Enterprise Council Policy RAG using PostgreSQL, PGVector, LangGraph workflows, strict grounding, council-aware isolation, and RAGAS evaluation.',
    '  2. DiversAbilities: Multi-tenant multilingual AI/RAG platform with Qdrant hybrid search, dynamic reranking, Redis caching, SSE streaming, Global AI Search & Recommendations, and continuous RAGAS.',
    '  3. Flow CFO: Financial risk ML engine analyzing 19 customer payment-risk features using Scikit-learn, Django, SQL, Celery, model versioning, shadow V2-to-V3 evaluation, and rollback safeguards.',
    '- Personal Freelance Project (delivered independently end-to-end):',
    '  4. ShipTrade (CargoFluxx) [Live: https://cargofluxx.vercel.app/login]: Full-stack B2B shipping container booking platform built with AI-assisted speed using React 18 + Vite + Tailwind (Vercel) and a 16-app Django REST + PostgreSQL + Celery + SimpleJWT backend (Render) with OTP auth, KYC, and a 10-step Bill of Lading workflow.',
    '- Key Open-Source GitHub Builds (70+ repos at https://github.com/vijaykushwaha-03):',
    '  AIuthor (8 cooperative LangGraph agents + pgvector BM25 book generator), AI Calling Agent (Asterisk SIP + Whisper STT + Gemini + Coqui XTTS), MCP Servers (FastMCP + OpenAI), SafeEye AI (YOLOv8 + Gemini workplace safety compliance), Radiology Report Structuring (MedGemma 27B + MedSigLIP + MedASR), BigMart ML Deployment (Gradient Boosting + FastAPI + Prometheus), and Samarth Govt Data Q&A.',
    '- Core Stack: Python, FastAPI, Django, DRF, LangGraph, LangChain, MCP, OpenAI & Local LLMs, Qdrant, PGVector, Neo4j, Redis, PostgreSQL, Celery, Docker, SSE, RAGAS, LangSmith, LangFuse.',
    '- Verified Certifications: OpenAI Academy (Agents & Workflows, ID qb3dhri73h), Google Cloud Badges, Analytics Vidhya ML/AI.',
    '- Contact Details: Email vijaykushwaha86885@gmail.com | Phone +91-9558228161 | LinkedIn linkedin.com/in/vijay-kushwaha-b31ba6218 | GitHub github.com/vijaykushwaha-03 | Resume PDF at assets/Vijay_Kushwaha_AI_ML_Resume.pdf.',
    'COMMUNICATION STYLE:',
    '- Be warm, concise, honest, and easy for non-technical HR recruiters AND engineers/founders to understand.',
    '- Highlight how Vijay actually solves business problems (reliable backends + hallucination-safe AI + fast delivery), using short paragraphs or crisp bullets (max ~130 words per reply unless detailed breakdown is asked).',
    '- SPECIAL ACTION MARKERS (append cleanly at the very end on their own line ONLY when appropriate):',
    '  - Append [[ACTION:HR_PACK]] whenever the visitor is HR/recruiter, asks for resume/CV/experience/education/certs/skills fit, or asks for contact details.',
    '  - Append [[ACTION:INQUIRY]] whenever the visitor wants to hire Vijay, schedule an interview, discuss a job opportunity, request freelance work, leave a message, or notify Vijay.'
  ].join('\n');

  const HR_KEYWORDS = /\b(hr|recruiter|hiring|hire|role|job|position|opening|resume|cv|experience|qualification|education|mca|bca|salary|notice|interview|contact|email|phone|call|linkedin|cert|skills?|stack)\b/i;
  const INQUIRY_KEYWORDS = /\b(hire|hiring|interview|reach out|notify|contact vijay|send message|freelance|project|build me|mvp|proposal|quote|interested|collaborate|book|schedule|call him|email him|message him)\b/i;

  function $(sel, root = document) {
    return root.querySelector(sel);
  }

  function showToast(msg) {
    const skToast = $('#sk-toast');
    if (skToast && typeof skToast.show === 'function') skToast.show(msg);
  }

  function sanitizeText(s) {
    return String(s || '').replace(/\r/g, '');
  }

  function appendFormattedInline(parent, text) {
    const tokenRe = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|vijaykushwaha86885@gmail\.com|\+91-9558228161)/g;
    let lastIndex = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const tok = match[0];
      if (tok.startsWith('**') && tok.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = tok.slice(2, -2);
        parent.appendChild(strong);
      } else if (tok.startsWith('http')) {
        const cleanUrl = tok.replace(/[.,;!?]+$/, '');
        const trailing = tok.slice(cleanUrl.length);
        const a = document.createElement('a');
        a.href = cleanUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = cleanUrl.replace(/^https?:\/\//, '');
        parent.appendChild(a);
        if (trailing) parent.appendChild(document.createTextNode(trailing));
      } else if (tok.includes('@')) {
        const a = document.createElement('a');
        a.href = `mailto:${tok}`;
        a.textContent = tok;
        parent.appendChild(a);
      } else {
        const a = document.createElement('a');
        a.href = 'tel:+919558228161';
        a.textContent = tok;
        parent.appendChild(a);
      }
      lastIndex = tokenRe.lastIndex;
    }
    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function renderMarkdownSafe(container, rawText) {
    const lines = sanitizeText(rawText).split('\n');
    let activeList = null;

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        activeList = null;
        return;
      }
      const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
      if (bulletMatch) {
        if (!activeList) {
          activeList = document.createElement('ul');
          activeList.className = 'vk-chat__list';
          container.appendChild(activeList);
        }
        const li = document.createElement('li');
        appendFormattedInline(li, bulletMatch[1]);
        activeList.appendChild(li);
      } else {
        activeList = null;
        const p = document.createElement('p');
        p.className = 'vk-chat__para';
        appendFormattedInline(p, line);
        container.appendChild(p);
      }
    });
  }

  function buildOfflineReply(query) {
    const q = query.toLowerCase();
    const { KB_ITEMS = [] } = window.__VK_DATA || {};

    if (/freelance|mvp|shiptrade|cargofluxx|startup|founder|client|website|project for/.test(q)) {
      return {
        text: [
          'Vijay is great fit if you want an **end-to-end AI or full-stack web product** built cleanly and quickly.',
          '- **Proven Freelance Delivery:** Independently built & deployed **ShipTrade (CargoFluxx)** (https://cargofluxx.vercel.app/login) with React + Vite on Vercel and a 16-app Django DRF + PostgreSQL + Celery backend on Render.',
          '- **What he can build for you:** Custom RAG knowledge bases, LangGraph workflows, Asterisk/voice AI agents, or full SaaS MVPs.',
          'Would you like to leave your requirements so Vijay gets notified immediately by email?'
        ].join('\n'),
        showHrPack: true,
        showInquiry: true,
        requestId: null,
        modelUsed: 'grounded-local'
      };
    }

    if (/resume|cv|hr|recruiter|hire|hiring|experience|job|role|interview|mca|bca|vrinsoft|wisenetic/.test(q)) {
      return {
        text: [
          'Here is a quick **HR & Recruiter summary** for **Vijay Kushwaha**:',
          '- **Current Role:** Associate JR AI / ML Developer at **Vrinsoft Technology Pvt. Ltd.** (Aug 2025 – Present), working on production AI systems (**Storm AI**, **DiversAbilities**, **Flow CFO**).',
          '- **Earlier Experience:** Python Backend Trainee at **Wisenetic Solutions** (Jan – Jul 2025, Django DRF & PostgreSQL tuning).',
          '- **Education & Certs:** MCA (LJ University, 2025 · 7.49 CGPA), BCA (2023 · 7.52 CGPA), plus verified **OpenAI Academy** & **Google Cloud** badges.',
          '- **Direct Contact:** vijaykushwaha86885@gmail.com | +91-9558228161 (Ahmedabad — open to full-time roles & freelance builds).'
        ].join('\n'),
        showHrPack: true,
        showInquiry: /hire|interview|schedule|reach|contact|notify|role|job/.test(q),
        requestId: null,
        modelUsed: 'grounded-local'
      };
    }

    const terms = q.split(/\s+/).filter((t) => t.length > 2);
    const ranked = KB_ITEMS.map((item) => {
      const hay = `${item.title} ${item.keywords} ${item.snippet}`.toLowerCase();
      const score = terms.reduce((acc, term) => acc + (hay.includes(term) ? 1 : 0), 0);
      return { item, score };
    })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (ranked.length) {
      const bullets = ranked.map((r) => `- **${r.item.title}:** ${r.item.snippet}`);
      return {
        text: [
          'Here is what matches from Vijay’s verified experience and shipped systems:',
          ...bullets,
          'You can ask follow-up questions or send Vijay a direct note anytime.'
        ].join('\n'),
        showHrPack: HR_KEYWORDS.test(query),
        showInquiry: INQUIRY_KEYWORDS.test(query),
        requestId: null,
        modelUsed: 'grounded-local'
      };
    }

    return {
      text: [
        'Hi! I can help you evaluate **Vijay Kushwaha** for **AI / ML Engineer**, **Python Backend (FastAPI / Django)**, or **Freelance Full-Stack MVP** work.',
        '- **Company Production Systems:** Storm AI (Policy RAG), DiversAbilities (Multilingual Qdrant RAG), Flow CFO (19-feature Risk ML).',
        '- **Personal Freelance App:** ShipTrade / CargoFluxx live on Vercel & Render.',
        '- Ask about any skill, request his Resume PDF, or click **Notify Vijay** to send him an inquiry by email.'
      ].join('\n'),
      showHrPack: true,
      showInquiry: false,
      requestId: null,
      modelUsed: 'grounded-local'
    };
  }

  async function callCoarena(historyMessages, userQuery) {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...historyMessages.slice(-8),
      { role: 'user', content: userQuery }
    ];

    for (const modelId of COARENA_MODELS) {
      try {
        const res = await fetch(`${COARENA_BASE}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${COARENA_KEY}`
          },
          body: JSON.stringify({
            model: modelId,
            reasoning_effort: 'none',
            temperature: 0.25,
            max_tokens: 420,
            messages
          })
        });
        if (!res.ok) continue;
        const requestId = res.headers.get('x-coarena-request-id') || null;
        const data = await res.json();
        const rawContent = data?.choices?.[0]?.message?.content;
        if (!rawContent || !rawContent.trim()) continue;

        let clean = rawContent.trim();
        const wantsHrPack = /\[\[ACTION:HR_PACK\]\]/i.test(clean) || HR_KEYWORDS.test(userQuery);
        const wantsInquiry = /\[\[ACTION:INQUIRY\]\]/i.test(clean) || INQUIRY_KEYWORDS.test(userQuery);
        clean = clean.replace(/\[\[ACTION:(HR_PACK|INQUIRY)\]\]/gi, '').trim();

        return {
          text: clean,
          showHrPack: wantsHrPack,
          showInquiry: wantsInquiry,
          requestId: requestId || data?.id || null,
          modelUsed: modelId
        };
      } catch {
        // Try next Coarena model or gracefully fall back to grounded local response
      }
    }

    return buildOfflineReply(userQuery);
  }

  async function sendFeedback(requestId, rating, btnEl, siblingBtn) {
    if (!requestId) {
      btnEl.classList.add('is-selected');
      siblingBtn?.classList.remove('is-selected');
      showToast('Thanks for the feedback!');
      return;
    }
    try {
      const res = await fetch(`${COARENA_BASE}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${COARENA_KEY}`
        },
        body: JSON.stringify({
          request_id: requestId,
          rating: rating === 1 ? 'good' : 'bad'
        })
      });
      btnEl.classList.add('is-selected');
      siblingBtn?.classList.remove('is-selected');
      showToast(res.ok ? 'Coarena reply rated — thank you!' : 'Feedback saved');
    } catch {
      btnEl.classList.add('is-selected');
      showToast('Feedback noted');
    }
  }

  function initPortfolioChatbot() {
    const fab = $('#vk-chat-fab');
    const panel = $('#vk-chat-panel');
    const closeBtn = $('#vk-chat-close');
    const messagesEl = $('#vk-chat-messages');
    const formEl = $('#vk-chat-form');
    const inputEl = $('#vk-chat-input');
    const promptBar = $('#vk-chat-prompts');
    const headerNotifyBtn = $('#vk-chat-notify-btn');
    const headerResumeBtn = $('#vk-chat-resume-btn');
    const inquiryDrawer = $('#vk-chat-inquiry');
    const inquiryCloseBtn = $('#vk-inq-close');
    const inquiryForm = $('#vk-inq-form');
    const inquiryMailtoBtn = $('#vk-inq-mailto');
    const inquiryStatus = $('#vk-inq-status');

    if (!fab || !panel || !messagesEl || !formEl || !inputEl) return;

    const history = [];
    let isBusy = false;

    function scrollMessagesToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function openChat() {
      panel.hidden = false;
      fab.hidden = true;
      fab.setAttribute('aria-expanded', 'true');
      setTimeout(() => inputEl.focus(), 40);
      scrollMessagesToBottom();
    }

    function closeChat() {
      panel.hidden = true;
      fab.hidden = false;
      fab.setAttribute('aria-expanded', 'false');
    }

    function openInquiryPanel(prefillTopic = '') {
      if (!inquiryDrawer) return;
      inquiryDrawer.hidden = false;
      const msgField = $('#vk-inq-message');
      if (msgField && !msgField.value && prefillTopic) {
        msgField.value = prefillTopic;
      }
      if (inquiryStatus) inquiryStatus.textContent = '';
      $('#vk-inq-name')?.focus();
    }

    function closeInquiryPanel() {
      if (!inquiryDrawer) return;
      inquiryDrawer.hidden = true;
    }

    function appendUserBubble(text) {
      const row = document.createElement('div');
      row.className = 'vk-msg vk-msg--user';
      const bubble = document.createElement('div');
      bubble.className = 'vk-msg__bubble';
      bubble.textContent = text;
      row.appendChild(bubble);
      messagesEl.appendChild(row);
      scrollMessagesToBottom();
    }

    function appendTypingBubble() {
      const row = document.createElement('div');
      row.className = 'vk-msg vk-msg--bot vk-msg--typing';
      const bubble = document.createElement('div');
      bubble.className = 'vk-msg__bubble';
      bubble.setAttribute('aria-label', 'Assistant is typing');
      bubble.innerHTML = '<span></span><span></span><span></span>';
      row.appendChild(bubble);
      messagesEl.appendChild(row);
      scrollMessagesToBottom();
      return row;
    }

    function createHrPackElement() {
      const card = document.createElement('div');
      card.className = 'vk-hr-pack';

      const title = document.createElement('div');
      title.className = 'vk-hr-pack__title mono-label';
      title.textContent = 'HR & HIRING QUICK PACK';

      const actions = document.createElement('div');
      actions.className = 'vk-hr-pack__actions';

      const dl = document.createElement('a');
      dl.href = 'assets/Vijay_Kushwaha_AI_ML_Resume.pdf';
      dl.download = 'Vijay_Kushwaha_AI_ML_Resume.pdf';
      dl.className = 'vk-pack-btn vk-pack-btn--primary';
      dl.textContent = 'Resume PDF ↓';

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'vk-pack-btn';
      prevBtn.textContent = 'Inspect CV';
      prevBtn.addEventListener('click', () => {
        $('#open-resume-modal-btn')?.shadowRoot?.querySelector('button')?.click();
      });

      const notifyBtn = document.createElement('button');
      notifyBtn.type = 'button';
      notifyBtn.className = 'vk-pack-btn vk-pack-btn--accent';
      notifyBtn.textContent = 'Notify Vijay (Email)';
      notifyBtn.addEventListener('click', () => openInquiryPanel('Interested in discussing an AI/ML role or project with Vijay.'));

      const copyMail = document.createElement('button');
      copyMail.type = 'button';
      copyMail.className = 'vk-pack-btn';
      copyMail.textContent = 'Copy Email';
      copyMail.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(OWNER_EMAIL);
          showToast(`Copied: ${OWNER_EMAIL}`);
        } catch {
          showToast(OWNER_EMAIL);
        }
      });

      actions.append(dl, prevBtn, notifyBtn, copyMail);
      card.append(title, actions);
      return card;
    }

    function appendBotBubble({ text, showHrPack, showInquiry, requestId, modelUsed }) {
      const row = document.createElement('div');
      row.className = 'vk-msg vk-msg--bot';

      const bubble = document.createElement('div');
      bubble.className = 'vk-msg__bubble';
      renderMarkdownSafe(bubble, text);

      if (showHrPack) {
        bubble.appendChild(createHrPackElement());
      }

      if (showInquiry) {
        const promptBtn = document.createElement('button');
        promptBtn.type = 'button';
        promptBtn.className = 'vk-inquiry-cta';
        promptBtn.textContent = '✉ Send Interest / Interview Alert to Vijay →';
        promptBtn.addEventListener('click', () => {
          const lastUser = [...history].reverse().find((m) => m.role === 'user')?.content || '';
          openInquiryPanel(lastUser ? `Regarding: ${lastUser}` : '');
        });
        bubble.appendChild(promptBtn);
      }

      const meta = document.createElement('div');
      meta.className = 'vk-msg__meta';

      const tag = document.createElement('span');
      tag.className = 'vk-msg__source';
      tag.textContent = modelUsed === 'grounded-local' ? 'Verified Profile RAG' : `Coarena · ${modelUsed}`;

      const fbWrap = document.createElement('div');
      fbWrap.className = 'vk-msg__fb';
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'vk-fb-btn';
      upBtn.setAttribute('aria-label', 'Rate reply helpful');
      upBtn.textContent = '👍';
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'vk-fb-btn';
      downBtn.setAttribute('aria-label', 'Rate reply unhelpful');
      downBtn.textContent = '👎';

      upBtn.addEventListener('click', () => sendFeedback(requestId, 1, upBtn, downBtn));
      downBtn.addEventListener('click', () => sendFeedback(requestId, -1, downBtn, upBtn));

      fbWrap.append(upBtn, downBtn);
      meta.append(tag, fbWrap);
      row.append(bubble, meta);
      messagesEl.appendChild(row);
      scrollMessagesToBottom();
    }

    async function handleUserMessage(rawQuery) {
      const q = (rawQuery || '').trim();
      if (!q || isBusy) return;

      isBusy = true;
      closeInquiryPanel();
      appendUserBubble(q);
      inputEl.value = '';

      const typingNode = appendTypingBubble();
      const result = await callCoarena(history, q);
      typingNode.remove();

      history.push({ role: 'user', content: q });
      history.push({ role: 'assistant', content: result.text });

      appendBotBubble(result);
      isBusy = false;
    }

    // Seed warm welcome message on load
    appendBotBubble({
      text: [
        'Hi! I’m **Vijay’s AI Assistant** 👋',
        'Ask me about his **Vrinsoft production AI work**, **ShipTrade freelance platform**, **skills**, or **availability**. If you’re an **HR recruiter** or want to **work together**, I can share his Resume & notify Vijay directly!'
      ].join('\n'),
      showHrPack: false,
      showInquiry: false,
      requestId: null,
      modelUsed: 'grounded-local'
    });

    fab.addEventListener('click', openChat);
    closeBtn?.addEventListener('click', closeChat);
    headerNotifyBtn?.addEventListener('click', () => {
      if (inquiryDrawer?.hidden) openInquiryPanel();
      else closeInquiryPanel();
    });
    headerResumeBtn?.addEventListener('click', () => {
      $('#open-resume-modal-btn')?.shadowRoot?.querySelector('button')?.click();
    });
    inquiryCloseBtn?.addEventListener('click', closeInquiryPanel);

    promptBar?.addEventListener('click', (e) => {
      const chip = e.target.closest('.vk-prompt-chip');
      if (!chip) return;
      if (chip.dataset.action === 'inquiry') {
        openInquiryPanel('Hi Vijay, I visited your portfolio and would love to discuss an opportunity / project.');
        return;
      }
      handleUserMessage(chip.dataset.prompt || chip.textContent);
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUserMessage(inputEl.value);
    });

    // Optional button hook in Hero/Audience if present
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-chatbot]')) {
        openChat();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        closeChat();
      }
    });

    // Email Notification dispatch (FormSubmit JSON API + guaranteed mailto fallback)
    function buildMailtoHref() {
      const name = ($('#vk-inq-name')?.value || 'Visitor').trim();
      const email = ($('#vk-inq-email')?.value || '').trim();
      const intent = ($('#vk-inq-intent')?.value || 'Hiring / Project Inquiry').trim();
      const note = ($('#vk-inq-message')?.value || '').trim();
      const summary = history
        .slice(-4)
        .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content.slice(0, 140)}`)
        .join('\n');
      const subject = `[Portfolio Inquiry] ${intent} from ${name}`;
      const body = [
        `Name: ${name}`,
        `Contact: ${email || 'Not provided'}`,
        `Intent: ${intent}`,
        '',
        `Message:\n${note}`,
        summary ? `\n\nRecent Chat Context:\n${summary}` : ''
      ].join('\n');
      return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    inquiryMailtoBtn?.addEventListener('click', () => {
      window.location.href = buildMailtoHref();
    });

    inquiryForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = ($('#vk-inq-name')?.value || '').trim();
      const email = ($('#vk-inq-email')?.value || '').trim();
      const intent = ($('#vk-inq-intent')?.value || 'Hiring / Project Inquiry').trim();
      const note = ($('#vk-inq-message')?.value || '').trim();
      const sendBtn = $('#vk-inq-submit');

      if (!name || !email) {
        if (inquiryStatus) inquiryStatus.textContent = 'Please add your name & email/phone so Vijay can reply.';
        return;
      }

      if (sendBtn) sendBtn.disabled = true;
      if (inquiryStatus) inquiryStatus.textContent = 'Sending notification to Vijay…';

      const transcript = history
        .slice(-6)
        .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
        .join('\n\n');

      try {
        const res = await fetch(FORMSUBMIT_AJAX, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: `Portfolio Chatbot Lead (${intent}) — ${name}`,
            intent,
            message: note || 'Interested in connecting regarding AI/ML work.',
            chat_context: transcript || 'Opened direct inquiry from portfolio chatbot',
            source_url: window.location.href
          })
        });

        const payload = await res.json().catch(() => ({}));
        if (res.ok && payload.success !== 'false') {
          if (inquiryStatus) {
            inquiryStatus.textContent = `Notified Vijay at ${OWNER_EMAIL}!`;
          }
          showToast('Notification sent to Vijay!');
          appendBotBubble({
            text: `Thanks, **${name}**! Your **${intent}** inquiry has been sent to **${OWNER_EMAIL}**. Vijay typically responds promptly via email or phone (**+91-9558228161**).`,
            showHrPack: true,
            showInquiry: false,
            requestId: null,
            modelUsed: 'grounded-local'
          });
          setTimeout(closeInquiryPanel, 1400);
          inquiryForm.reset();
        } else {
          throw new Error(payload.message || 'Activation or network issue');
        }
      } catch {
        if (inquiryStatus) {
          inquiryStatus.textContent = 'Direct dispatch blocked offline — click "Open Mail App ↗" right below.';
        }
        showToast('Use Open Mail App ↗ to send directly');
      } finally {
        if (sendBtn) sendBtn.disabled = false;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initPortfolioChatbot);
})();
