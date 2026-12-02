/** Client-side portfolio assistant and inquiry form. */
(function () {
  const OWNER_EMAIL = 'vijaykushwaha86885@gmail.com';
  const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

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

  function evidenceReply(query, hits) {
    const [best] = hits;
    const sentences = best.text.split(/(?:\s+-\s+|(?<=[.!?])\s+)/).filter(Boolean);
    const terms = query.toLowerCase().match(/[a-z0-9]+/g) || [];
    const relevance = line => terms.filter(t => t.length > 2 && line.toLowerCase().includes(t)).length;
    const relevant = sentences.map((line, i) => ({ line, i, score: relevance(line) }))
      .sort((a, b) => b.score - a.score || a.i - b.i).slice(0, 2).sort((a, b) => a.i - b.i);
    const passage = relevant.map(s => s.line).join(' ');
    if (/\b(simple|layman|plain english|in short|books?|pays? late|hard hats?)\b/i.test(query)) {
      const examples = [
        [/aiuthor/i, 'AIuthor helps turn a book idea into a manuscript. Different agents plan, write, and edit it.'],
        [/flow cfo/i, 'Flow CFO looks at past payments to estimate which invoices might be paid late.'],
        [/safeeye/i, 'SafeEye uses camera footage to spot workplace safety issues, such as missing protective equipment.'],
        [/storm ai/i, 'Storm AI helps people look up council policies and grounds its answers in the relevant council’s documents.'],
        [/diversabilities/i, 'DiversAbilities helps people search their organization’s documents and ask questions in different languages.']
      ];
      const example = examples.find(([pattern]) => pattern.test(best.title));
      if (example && !/\b(how did|which|stack|language|characters|memory|format|agents are)\b/i.test(query)) return example[1];
    }
    if (best.kind === 'github') return '**' + best.title + '**' + (passage ? ' — ' + passage : ' is listed on Vijay’s GitHub profile.');
    if (best.kind === 'resume' && best.title.includes('|')) return best.title.split('|').slice(0, 2).map(s => s.trim()).join(' at ') + '. ' + passage;
    return passage || best.title;
  }

  function buildReply(query, history) {
    const { SYSTEMS, KB_ITEMS, LENS_CONTENT, searchPortfolio } = window.__VK_DATA;
    const words = query.toLowerCase().normalize('NFKC').replace(/[’']/g, '')
      .replace(/\br(?:ighgt|igth|ihgt)\b/g, 'right').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const brief = (text) => ({ text, quiet: true });
    if (/^(?:(?:oh|ok|okay) )?(?:no thanks|no thank you|nope|not now|maybe later|im good|all good|nothing else)(?: im good)?$/.test(words))
      return brief('No problem. Have a good one!');
    if (/^(thanks|thank you|thank you so much|cheers|bye|goodbye)$/.test(words))
      return brief(/bye/.test(words) ? 'See you around!' : 'You’re welcome!');
    if (/^(?:(?:hi|hey|hello) )?(?:how (?:are|r) (?:you|u)|hows it going|how are you doing)(?: today)?$/.test(words))
      return brief('Doing well, thanks for asking! How’s your day going?');
    if (/^(hi|hey|hello|namaste|good morning|good evening)( there)?$/.test(words))
      return brief(history.length ? 'Hey again! What’s on your mind?' : 'Hey! Nice to meet you. What’s on your mind?');
    if (/\b(?:right|good|bad|best) time\b/.test(words) && !/\b(call|contact|reach|message)\b/.test(words))
      return brief('Do you mean the current time, or whether it’s a good time to contact Vijay?');
    if (/\b(current time|what time is it|time now|local time)\b/.test(words)) {
      const india = /\b(india|ahmedabad|vijay)\b/.test(words);
      const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
        ...(india ? { timeZone: 'Asia/Kolkata' } : {}) }).format(new Date());
      return brief(india ? 'In Ahmedabad it’s ' + time + '.' : 'Your device’s local time is ' + time + '.');
    }
    if (/\b(salary|notice period|available now|free now|right time to (call|contact)|good time to (call|contact))\b/.test(words))
      return { text: /salary|notice period/.test(words) ? 'Vijay hasn’t listed those hiring terms. You can ask him directly.' : 'I can’t see Vijay’s calendar. Send him a note with a time that works for you.', showInquiry: true };
    if (/^(?:to )?(?:contact|call|reach|message)(?: him| vijay)?$/.test(words))
      return { text: 'You can email Vijay at ' + OWNER_EMAIL + ' or leave him a message here.', showInquiry: true };
    if (/\b(his email|email address|email him|email vijay)\b/.test(words))
      return { text: 'Vijay’s email is ' + OWNER_EMAIL + '.', showInquiry: true };
    const showHrPack = HR_KEYWORDS.test(query);
    const showInquiry = INQUIRY_KEYWORDS.test(query);
    let text;
    const previous = history.at(-1);
    const correction = query.match(/\b(?:i meant|i was asking about|i(?:’m|'m| am) asking about|my question was about)\s+(.+)/i);
    if (correction) {
      const revised = buildReply(correction[1], []);
      return { ...revised, text: 'Got it. ' + revised.text };
    }
    const intent = globalThis.portfolioSemantics?.dialogueIntent(query);
    if (intent === 'repair') return brief('I missed what you were asking. Which part should I focus on?');
    if (intent === 'decline') return brief('You’re welcome. I’ll leave it there.');
    if (intent === 'positive' && !query.includes('?')) return brief('Glad that helped!');
    if (intent === 'simplify' && previous?.sources?.length) {
      const simple = evidenceReply('in simple words', previous.sources);
      return { text: simple === previous.content ? 'Which part would you like me to unpack?' : simple,
        topic: previous.topic, sources: previous.sources, quiet: true };
    }
    const followUp = /\b(it|its|that project|this project|that system|tell me more|go on|stack)\b/.test(words);
    const hits = globalThis.retrievePortfolio(query, previous?.topic || '');
    const broadResume = /\b(resume|cv|résumé)\b/i.test(words) &&
      !/education|job|college|marks|grade|degree|cgpa|technolog|skill|employ|stud/.test(words);
    const knownPipeline = previous?.topic && Object.keys(SYSTEMS).some(key => previous.topic.toLowerCase().startsWith(key));
    const namedPipeline = /\bstorm ai\b|\bdiversabilities\b|\bflow cfo\b/.test(words);
    if (followUp && previous?.sources?.length && /\b(link|code|source|repo)\b/.test(words)) {
      return { text: 'Here’s the source for ' + previous.topic + '.', topic: previous.topic, sources: previous.sources };
    }
    const specific = /\b(simple|layman|compare|resume|cv|features|evaluation|risk|github|repo|readme)\b/.test(words);
    if (hits.length && !broadResume && !(followUp && knownPipeline) && (!namedPipeline || specific) &&
        !/\b(hire|hiring)\b/.test(words)) {
      const best = hits[0];
      return { text: evidenceReply(query, hits), topic: best.title, sources: [best], showHrPack: false, showInquiry: false };
    }

    if (/\b(resume|cv)\b/i.test(words) || words.includes('résumé')) {
      text = LENS_CONTENT.recruiter.copy;
    } else if (/\b(integrat\w*|upgrade\w*|revenue|mvp)\b/i.test(query)) {
      text = LENS_CONTENT.product.copy;
    } else {
      const prior = history.at(-1)?.topic;
      const items = KB_ITEMS.filter((item) => item.href?.startsWith('#'));
      const ranked = searchPortfolio(words, items);
      const explicit = ranked.find(({ item }) => words.split(' ').some(word =>
        word.length > 1 && item.keywords.split(' ').includes(word)));
      const namedProject = items.find(entry => entry.href === '#systems' &&
        words.includes(entry.title.split(' — ')[0].toLowerCase()));
      const item = namedProject || (followUp && items.find(entry => entry.title === prior)) || explicit?.item;
      if (item) {
        const project = Object.values(SYSTEMS).find(system => item.title.toLowerCase().startsWith(system.id));
        if (project && /\b(stack|tools|technologies|built with)\b/.test(words))
          text = 'For ' + item.title.split(' — ')[0] + ', Vijay used ' + project.stack.join(', ') + '.';
        else if (project && followUp && prior === item.title) {
          const lastStep = history.at(-1)?.step ?? -1;
          const step = lastStep + 1;
          const node = project.nodes[step];
          text = node ? node.name + '. ' + node.desc : 'That covers the documented pipeline. Would you like the technology stack or a different project?';
          return { text, topic: item.title, step, showHrPack: false, showInquiry: false };
        }
        else text = item.title + '\n' + item.snippet;
        return { text, topic: item.title, sources: hits.slice(0, 1), showHrPack, showInquiry };
      }
      if (/\b(hire|hiring|recruiter|background|experience)\b/.test(words)) text = LENS_CONTENT.recruiter.copy;
      else return brief('I’m not sure what you mean by “' + query.slice(0, 100) + '”. What would you like to know?');
    }

    return { text, showHrPack, showInquiry };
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
    const inquiryDrawer = $('#vk-chat-inquiry');
    const inquiryCloseBtn = $('#vk-inq-close');
    const inquiryForm = $('#vk-inq-form');
    const inquiryMailtoBtn = $('#vk-inq-mailto');
    const inquiryStatus = $('#vk-inq-status');

    if (!fab || !panel || !messagesEl || !formEl || !inputEl || !window.__VK_DATA) return;

    const history = [];
    const endpoint = $('meta[name="portfolio-chat-endpoint"]')?.content.trim();
    const subtitle = $('.vk-chat__sub', panel);
    const idleLabel = endpoint ? 'Chat messages are sent to the AI provider' : 'Answers from the portfolio';
    subtitle.textContent = idleLabel;
    inputEl.maxLength = 2400;
    let pending = false;
    let encoderLoad;
    function loadEncoder() {
      if (!encoderLoad) {
        encoderLoad = new Promise(resolve => {
          const script = document.createElement('script');
          script.src = 'vendor/potion/encoder.js';
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.head.append(script);
        });
      }
      return encoderLoad;
    }

    function scrollMessagesToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function openChat() {
      loadEncoder();
      panel.hidden = false;
      fab.hidden = true;
      fab.setAttribute('aria-expanded', 'true');
      inputEl.focus();
      scrollMessagesToBottom();
    }

    function closeChat() {
      closeInquiryPanel();
      panel.hidden = true;
      fab.hidden = false;
      fab.setAttribute('aria-expanded', 'false');
      fab.focus();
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
      prevBtn.dataset.previewResume = '';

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
      promptBar.hidden = items?.length === 0;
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

    function appendBotBubble({ text, showHrPack, showInquiry, sources = [] }) {
      const row = document.createElement('div');
      row.className = 'vk-msg vk-msg--bot';

      const bubble = document.createElement('div');
      bubble.className = 'vk-msg__bubble';
      renderMarkdownSafe(bubble, text);
      for (const source of sources) {
        const link = document.createElement('a');
        link.href = source.url;
        link.textContent = (source.kind === 'github' ? 'GitHub' : source.kind === 'resume' ? 'Résumé' : 'Portfolio') + ' · ' + source.title;
        link.className = 'vk-msg__source';
        if (!source.url.startsWith('#')) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        bubble.append(link);
      }

      if (showHrPack) {
        bubble.appendChild(createHrPackElement());
      }

      if (showInquiry) {
        const promptBtn = document.createElement('button');
        promptBtn.type = 'button';
        promptBtn.className = 'vk-inquiry-cta';
        promptBtn.textContent = '✉ Send Interest / Interview Alert to Vijay →';
        promptBtn.addEventListener('click', () => {
          openInquiryPanel();
        });
        bubble.appendChild(promptBtn);
      }

      const meta = document.createElement('div');
      meta.className = 'vk-msg__meta';

      const tag = document.createElement('span');
      tag.className = 'vk-msg__source';
      tag.textContent = 'Vijay’s Assistant';

      meta.append(tag);
      row.append(bubble, meta);
      messagesEl.appendChild(row);
      scrollMessagesToBottom();
    }

    async function handleUserMessage(rawQuery) {
      const query = (rawQuery || '').trim().slice(0, 2400);
      if (!query || pending) return;

      closeInquiryPanel();
      appendUserBubble(query);
      inputEl.value = '';
      if (!globalThis.portfolioSemantics?.initialize()) {
        pending = true;
        formEl.setAttribute('aria-busy', 'true');
        await loadEncoder();
        pending = false;
        formEl.removeAttribute('aria-busy');
      }
      const reply = buildReply(query, history);
      if (endpoint || (window.LanguageModel && !reply.quiet)) {
        pending = true;
        subtitle.textContent = 'Thinking…';
        formEl.setAttribute('aria-busy', 'true');
        const messages = history.map(({ role, content }) => ({
          role: role === 'Visitor' ? 'user' : 'assistant',
          content: content.slice(0, 2400)
        }));
        messages.push({ role: 'user', content: query });
        try {
          if (!endpoint) {
            const model = window.LanguageModel;
            if (await model.availability() === 'available') {
              const evidence = globalThis.retrievePortfolio(query, history.at(-1)?.topic || '');
              const facts = evidence.map(item => item.title + ': ' + item.text).join('\n');
              const session = await model.create({ initialPrompts: [
                { role: 'system', content: 'You are Vijay’s portfolio assistant. Answer the visitor directly and conversationally. Use previous turns to understand references. Clarify ambiguous questions. Only use these facts for claims about Vijay:\n' + facts },
                ...messages.slice(0, -1)
              ] });
              try {
                const generated = await session.prompt(query, { signal: AbortSignal.timeout(20000) });
                if (generated.trim()) {
                  reply.text = generated.trim();
                  reply.sources = evidence.slice(0, 2);
                }
                subtitle.textContent = 'Answered on this device';
              } finally { session.destroy(); }
            } else subtitle.textContent = idleLabel;
          } else {
            const response = await fetch(endpoint, {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ messages }), signal: AbortSignal.timeout(15000)
            });
            if (!response.ok) throw new Error('Chat service unavailable');
            const result = await response.json();
            if (typeof result.text !== 'string' || !result.text.trim()) throw new Error('Empty reply');
            reply.text = result.text.trim();
            if (Array.isArray(result.sources)) {
              reply.sources = result.sources.map(source => globalThis.portfolioEvidence.find(item => item.url === source.url && item.title === source.title)).filter(Boolean).slice(0, 2);
            }
            subtitle.textContent = idleLabel;
          }
        } catch {
          subtitle.textContent = 'AI unavailable · showing portfolio information';
        } finally {
          pending = false;
          formEl.removeAttribute('aria-busy');
        }
      }
      history.push({ role: 'Visitor', content: query }, { role: 'Assistant', content: reply.text, topic: reply.topic, step: reply.step, sources: reply.sources });
      if (history.length > 6) history.splice(0, history.length - 6);
      appendBotBubble(reply);
      renderSuggestedPrompts(reply.quiet ? [] : deriveFollowUpPrompts(query, reply.text));
      if (!panel.hidden && inquiryDrawer.hidden && !document.querySelector('dialog[open]')) inputEl.focus();
    }
    // Seed warm welcome message & initial prompts on load
    renderSuggestedPrompts(INITIAL_PROMPTS);
    appendBotBubble({
      text: 'Hi, I’m Vijay’s portfolio assistant. What would you like to know?',
      showHrPack: false,
      showInquiry: false,
    });

    fab.addEventListener('click', openChat);
    closeBtn?.addEventListener('click', closeChat);
    headerNotifyBtn?.addEventListener('click', () => {
      if (inquiryDrawer?.hidden) openInquiryPanel();
      else closeInquiryPanel();
    });
    inquiryCloseBtn?.addEventListener('click', () => {
      closeInquiryPanel();
      headerNotifyBtn?.focus();
    });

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
      if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]')) {
        closeChat();
      }
    });

    // Email Notification dispatch (FormSubmit JSON API + guaranteed mailto fallback)
    function getSharedChatContext() {
      if (!$('#vk-inq-share-chat')?.checked) return '';
      return history.map(({ role, content }) => role + ': ' + content.slice(0, 250)).join('\n');
    }

    function buildMailtoHref() {
      const name = ($('#vk-inq-name')?.value || 'Visitor').trim();
      const email = ($('#vk-inq-email')?.value || '').trim();
      const intent = ($('#vk-inq-intent')?.value || 'Hiring / Project Inquiry').trim();
      const note = ($('#vk-inq-message')?.value || '').trim();
      const summary = getSharedChatContext();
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
        if (inquiryStatus) inquiryStatus.textContent = 'Please add your name and email so Vijay can reply.';
        return;
      }

      if (sendBtn) sendBtn.disabled = true;
      if (inquiryStatus) inquiryStatus.textContent = 'Sending notification to Vijay…';

      const transcript = getSharedChatContext();

      try {
        const res = await fetch(FORMSUBMIT_AJAX, {
          method: 'POST',
          signal: AbortSignal.timeout(10000),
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
            ...(transcript ? { chat_context: transcript } : {}),
            source_url: window.location.href
          })
        });

        const payload = await res.json();
        if (res.ok && (payload.success === true || payload.success === 'true')) {
          if (inquiryStatus) {
            inquiryStatus.textContent = `Notified Vijay at ${OWNER_EMAIL}!`;
          }
          showToast('Notification sent to Vijay!');
          appendBotBubble({
            text: `Thanks, **${name}**! Your **${intent}** inquiry has been sent to **${OWNER_EMAIL}**. Vijay typically responds promptly via email or phone (**+91-9558228161**).`,
            showHrPack: true,
            showInquiry: false,
          });
          setTimeout(closeInquiryPanel, 1400);
          inquiryForm.reset();
        } else {
          throw new Error(payload.message || 'Activation or network issue');
        }
      } catch {
        if (inquiryStatus) {
          inquiryStatus.textContent = 'Email could not be sent. Use Open Mail App to send the inquiry.';
        }
        showToast('Use Open Mail App ↗ to send directly');
      } finally {
        if (sendBtn) sendBtn.disabled = false;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initPortfolioChatbot);
})();
