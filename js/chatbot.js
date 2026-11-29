/**
 * Vijay AI Assistant — Personalized Career & Product AI Concierge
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
    "You are Vijay Kushwaha's personal portfolio assistant — warm, observant, grounded, and genuinely helpful.",
    'Reason carefully about who is asking (an HR recruiter, engineering manager, or product founder) and tailor your answer to what actually matters to them.',
    'STRICT GROUNDING RULES — ONLY state facts listed below. Never invent companies, metrics, dates, or tools (for example, NEVER mention Pinecone, FAISS, AWS Bedrock, or unlisted technologies):',
    '- Identity: Vijay Kushwaha, AI / ML Engineer in Ahmedabad, Gujarat, India (open to full-time AI/ML & Python backend roles, integrating revenue-driving AI features into existing platforms, and building pure AI/ML systems).',
    '- Current Company Role: Associate JR AI / ML Developer at Vrinsoft Technology Pvt. Ltd., Ahmedabad (Aug 2025 – Present).',
    '- Prior Company Role: Software Engineer Trainee (Python Backend) at Wisenetic Solutions, Ahmedabad (Jan 2025 – Jul 2025, 7 months — Django DRF APIs & PostgreSQL optimization).',
    '- Education: MCA, LJ University Ahmedabad (2025, CGPA 7.49); BCA, President Institute Ahmedabad (2023, CGPA 7.52).',
    '- Company Production Projects at Vrinsoft (mixing AI feature integration into live platforms & pure AI/ML engineering):',
    '  1. Storm AI: Council policy RAG intelligence with strict council-aware isolation, PostgreSQL + PGVector, LangGraph workflows, citation grounding, and RAGAS.',
    '  2. DiversAbilities: Upgraded enterprise platform with multi-tenant multilingual RAG chat, Qdrant hybrid search, dynamic reranking, content recommendations, Redis cache, SSE streaming, and RAGAS.',
    '  3. Flow CFO: Integrated ML payment-risk scoring into financial workflows using 19 customer features, Scikit-learn, Django, SQL, Celery async jobs, shadow V2-to-V3 rollout, and rollback safeguards.',
    '- Personal End-to-End Full-Stack Project (built independently):',
    '  4. ShipTrade (CargoFluxx) [https://cargofluxx.vercel.app/login]: Full-stack maritime container booking platform (Exporters, Vendors, Admins across a 10-step Bill of Lading flow) built with AI-assisted speed using React 18 + Vite + Tailwind on Vercel and a 16-app Django REST + PostgreSQL + Celery + SimpleJWT backend on Render.',
    '- Key Open-Source GitHub Builds (70+ repos on github.com/vijaykushwaha-03):',
    '  AIuthor (8 LangGraph agents + pgvector BM25 RAG book writer), AI Calling Agent (Asterisk SIP + Whisper STT + Gemini + Coqui XTTS), MCP Servers (FastMCP + OpenAI), SafeEye AI (YOLOv8 + Gemini safety vision), Radiology Report Structuring (MedGemma 27B + MedSigLIP + MedASR), BigMart ML (Gradient Boosting + FastAPI + Prometheus), Samarth Govt Data Q&A.',
    '- Core Verified Stack: Python, FastAPI, Django, Django REST Framework, LangGraph, LangChain, MCP, OpenAI & Local LLMs, Gemini, Qdrant, PGVector, Neo4j, Redis, PostgreSQL, Celery, Docker, SSE, RAGAS, LangSmith, LangFuse.',
    '- Verified Certifications: OpenAI Academy (Agents & Workflows, qb3dhri73h), Google Cloud Badges, Analytics Vidhya ML/AI.',
    '- Contact: vijaykushwaha86885@gmail.com | +91-9558228161 | linkedin.com/in/vijay-kushwaha-b31ba6218 | github.com/vijaykushwaha-03 | instagram.com/vijyyy___003',
    'STYLE & REASONING RULES:',
    '- Speak naturally like a thoughtful human advisor explaining the "why" — show how Vijay improves existing products with practical AI (recommendations, search, RAG, risk scoring) as well as building pure AI/ML systems.',
    '- Keep replies concise (~80–125 words, crisp short paragraphs or 2–4 clean bullets). Avoid dumping raw URLs/contact lists verbatim unless specifically asked (because the chat widget already renders clean Resume/Contact/Notify cards below your text!).',
    '- NEVER mention any underlying AI provider, API, model name, or phrases like "HR-Ready" or "Verified Profile RAG", and avoid calling his work "freelance".',
    '- OPTIONAL INTERACTIVE TAGS (put cleanly at the very end on their own line when relevant):',
    '  - [[ACTION:HR_PACK]] when discussing resume/CV, hiring fit, experience summary, education, certs, or contacts.',
    '  - [[ACTION:INQUIRY]] when visitor wants to hire, interview, book a call, discuss an AI project/role, or notify Vijay.',
    '  - [[SUGGEST:Follow-up question 1|Follow-up question 2|Follow-up question 3]] with 3 short, natural follow-up questions tailored specifically to what was just discussed (max ~6 words each).'
  ].join('\n');

  const INITIAL_PROMPTS = [
    { label: 'Why hire Vijay?', prompt: 'Why should a hiring team bring Vijay on as an AI / ML Engineer?' },
    { label: 'Share Resume & CV', prompt: 'I am hiring and would like Vijay’s resume, summary, and contact details.' },
    { label: 'AI Upgrades vs Pure AI', prompt: 'How has he integrated AI into existing products vs building pure AI/ML systems?' },
    { label: 'Notify Vijay ✉', action: 'inquiry' }
  ];

  function deriveFollowUpPrompts(userQuery, replyText) {
    const combined = `${userQuery} ${replyText}`.toLowerCase();
    if (/shiptrade|cargofluxx|mvp|founder|product|revenue|integrat|upgrade/.test(combined)) {
      return [
        { label: 'ShipTrade tech stack?', prompt: 'Break down the frontend and backend workflow of ShipTrade (CargoFluxx).' },
        { label: 'Voice & AI agent builds?', prompt: 'Tell me about his Asterisk AI Calling Agent and AIuthor multi-agent systems.' },
        { label: 'Share Resume & CV', prompt: 'Please share Vijay’s resume and certifications.' },
        { label: 'Contact Vijay ✉', action: 'inquiry' }
      ];
    }
    if (/storm|divers|flow cfo|vrinsoft|rag|langgraph|qdrant|pgvector|mlops|shadow/.test(combined)) {
      return [
        { label: 'How does he ensure accuracy?', prompt: 'How does Vijay use RAGAS, grounding, and shadow evaluation in production?' },
        { label: 'See ShipTrade project', prompt: 'Tell me about ShipTrade (CargoFluxx), his personal full-stack build.' },
        { label: 'Core skills & stack?', prompt: 'What are Vijay’s strongest daily backend and AI/ML tools?' },
        { label: 'Schedule a chat ✉', action: 'inquiry' }
      ];
    }
    if (/resume|cv|hr|recruiter|experience|education|mca|bca|cert|wisenetic|availability|notice/.test(combined)) {
      return [
        { label: 'Production projects at Vrinsoft?', prompt: 'What production AI projects did Vijay work on at Vrinsoft Technology?' },
        { label: 'End-to-end ShipTrade build?', prompt: 'Tell me about the live full-stack product Vijay built independently.' },
        { label: 'Open-source AI agents?', prompt: 'Which of his GitHub repositories best show his agentic AI skills?' },
        { label: 'Send interview alert ✉', action: 'inquiry' }
      ];
    }
    return [
      { label: 'Why hire Vijay?', prompt: 'What makes Vijay stand out compared to other junior/mid AI engineers?' },
      { label: 'Vrinsoft AI systems', prompt: 'Explain Storm AI, DiversAbilities, and Flow CFO in simple terms.' },
      { label: 'Share Resume & CV', prompt: 'Share Vijay’s resume summary and direct contact channels.' },
      { label: 'Notify Vijay ✉', action: 'inquiry' }
    ];
  }

  const HR_KEYWORDS = /\b(hr|recruiter|hiring|hire|role|job|position|opening|resume|cv|experience|qualification|education|mca|bca|salary|notice|interview|contact|email|phone|call|linkedin|cert|skills?|stack)\b/i;
  const INQUIRY_KEYWORDS = /\b(hire|hiring|interview|reach out|notify|contact vijay|send message|project|build me|mvp|proposal|interested|collaborate|book|schedule|call him|email him|message him)\b/i;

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

    if (/shiptrade|cargofluxx|mvp|founder|product|revenue|integrat|upgrade/.test(q)) {
      return {
        text: [
          'Vijay has hands-on experience both **upgrading existing platforms with AI** and **building full-stack & AI systems from scratch**:',
          '- **Revenue-Driving AI Features:** Built Global AI Search, content recommendations, multilingual SSE assistants, and 19-feature payment-risk scoring inside production company platforms.',
          '- **Independent Full-Stack Build:** Engineered **ShipTrade (CargoFluxx)** (https://cargofluxx.vercel.app/login) end-to-end with React + Vite on Vercel and a 16-app Django DRF + PostgreSQL + Celery backend on Render.',
          'Would you like to send Vijay a quick note about your team or product?'
        ].join('\n'),
        showHrPack: true,
        showInquiry: true,
        suggestions: deriveFollowUpPrompts(query, 'product'),
        requestId: null
      };
    }

    if (/resume|cv|hr|recruiter|hire|hiring|experience|job|role|interview|mca|bca|vrinsoft|wisenetic/.test(q)) {
      return {
        text: [
          'Vijay combines **production AI/ML experience** with **dependable Python backend engineering**:',
          '- **At Vrinsoft Technology (Aug 2025 – Present):** Works on production AI engines — **Storm AI** (Council Policy RAG), **DiversAbilities** (Multilingual Qdrant RAG), and **Flow CFO** (19-feature payment-risk ML).',
          '- **At Wisenetic Solutions (Jan – Jul 2025):** Built Django REST APIs and optimized PostgreSQL queries.',
          '- **Degrees & Certs:** MCA (2025 · 7.49 CGPA), BCA (2023 · 7.52 CGPA), plus **OpenAI Academy** & **Google Cloud** credentials.',
          'You can download or preview his PDF resume right below, or notify him directly.'
        ].join('\n'),
        showHrPack: true,
        showInquiry: /hire|interview|schedule|reach|contact|notify|role|job/.test(q),
        suggestions: deriveFollowUpPrompts(query, 'experience'),
        requestId: null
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
          'Here is how that connects to Vijay’s hands-on work:',
          ...bullets,
          'Happy to go deeper on architecture or share his resume.'
        ].join('\n'),
        showHrPack: HR_KEYWORDS.test(query),
        showInquiry: INQUIRY_KEYWORDS.test(query),
        suggestions: deriveFollowUpPrompts(query, ranked.map((r) => r.item.title).join(' ')),
        requestId: null
      };
    }

    return {
      text: [
        'Vijay brings **1+ years of production Python backend and applied AI/ML experience** across enterprise platforms and independent full-stack products.',
        '- **Enterprise AI at Vrinsoft:** Storm AI (Policy RAG), DiversAbilities (Multilingual Qdrant RAG), Flow CFO (Risk ML).',
        '- **Personal Full-Stack App:** ShipTrade / CargoFluxx live on Vercel & Render.',
        'Ask about his engineering decisions, role fit, or send him a quick note below.'
      ].join('\n'),
      showHrPack: true,
      showInquiry: false,
      suggestions: deriveFollowUpPrompts(query, ''),
      requestId: null
    };
  }

  async function callCoarena(historyMessages, userQuery) {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...historyMessages.slice(-8),
      { role: 'user', content: userQuery }
    ];

    for (const modelId of COARENA_MODELS) {
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 9000) : null;
      try {
        const res = await fetch(`${COARENA_BASE}/chat/completions`, {
          method: 'POST',
          signal: controller?.signal,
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
        if (timer) clearTimeout(timer);
        if (!res.ok) continue;
        const requestId = res.headers.get('x-coarena-request-id') || null;
        const data = await res.json();
        const rawContent = data?.choices?.[0]?.message?.content;
        if (!rawContent || !rawContent.trim()) continue;

        let clean = rawContent.trim();
        const wantsHrPack = /\[\[ACTION:HR_PACK\]\]/i.test(clean) || HR_KEYWORDS.test(userQuery);
        const wantsInquiry = /\[\[ACTION:INQUIRY\]\]/i.test(clean) || INQUIRY_KEYWORDS.test(userQuery);

        let suggestions = null;
        const suggestMatch = clean.match(/\[\[SUGGEST:([^\]]+)\]\]/i);
        if (suggestMatch && suggestMatch[1]) {
          const parsed = suggestMatch[1]
            .split('|')
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 3)
            .map((qText) => ({
              label: qText.length > 32 ? `${qText.slice(0, 30)}…` : qText,
              prompt: qText
            }));
          if (parsed.length) {
            suggestions = [...parsed, { label: 'Notify Vijay ✉', action: 'inquiry' }];
          }
        }

        clean = clean
          .replace(/\[\[ACTION:(HR_PACK|INQUIRY)\]\]/gi, '')
          .replace(/\[\[SUGGEST:[^\]]+\]\]/gi, '')
          .trim();

        return {
          text: clean,
          showHrPack: wantsHrPack,
          showInquiry: wantsInquiry,
          suggestions: suggestions || deriveFollowUpPrompts(userQuery, clean),
          requestId: requestId || data?.id || null
        };
      } catch {
        if (timer) clearTimeout(timer);
        // Try next model or gracefully fall back to grounded local response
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
      showToast(res.ok ? 'Thanks for your feedback!' : 'Feedback saved');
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

    function renderSuggestedPrompts(items) {
      if (!promptBar) return;
      promptBar.replaceChildren();
      (items || INITIAL_PROMPTS).forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vk-prompt-chip';
        if (item.action) btn.dataset.action = item.action;
        if (item.prompt) btn.dataset.prompt = item.prompt;
        btn.textContent = item.label;
        promptBar.appendChild(btn);
      });
      promptBar.scrollLeft = 0;
    }

    function appendBotBubble({ text, showHrPack, showInquiry, requestId }) {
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
      tag.textContent = 'Vijay’s Assistant';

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
      renderSuggestedPrompts(result.suggestions || deriveFollowUpPrompts(q, result.text));
      isBusy = false;
    }

    // Seed warm welcome message & initial prompts on load
    renderSuggestedPrompts(INITIAL_PROMPTS);
    appendBotBubble({
      text: [
        'Hi there! I’m **Vijay’s portfolio assistant** 👋',
        'Ask how he integrates revenue-driving AI features into existing apps, his **Vrinsoft production systems**, **ShipTrade**, or hiring availability — or pick a question below.'
      ].join('\n'),
      showHrPack: false,
      showInquiry: false,
      requestId: null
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
