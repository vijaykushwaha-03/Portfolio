(function () {
  const { SYSTEMS, KB_ITEMS, LENS_CONTENT } = window.__VK_DATA || {
    SYSTEMS: {},
    KB_ITEMS: [],
    LENS_CONTENT: {}
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* --------------------------------------------------------------------------
   1. Sakuga VFX Toast Feedback
   -------------------------------------------------------------------------- */
function showToast(msg) {
  const skToast = $('#sk-toast');
  if (skToast && typeof skToast.show === 'function') {
    skToast.show(msg);
  }
}

/* --------------------------------------------------------------------------
   2. Theme Toggle (Paper Light / Blueprint Dark)
   -------------------------------------------------------------------------- */
function initTheme() {
  const saved = localStorage.getItem('vk-theme');
  if (saved === 'paper' || saved === 'blueprint') {
    document.documentElement.setAttribute('data-theme', saved);
  }
  const metaTheme = $('meta[name="theme-color"]');
  const syncMeta = () => {
    const t = document.documentElement.getAttribute('data-theme');
    if (metaTheme) metaTheme.setAttribute('content', t === 'blueprint' ? '#101211' : '#F5F2EB');
  };
  syncMeta();

  $('#theme-toggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'blueprint' ? 'paper' : 'blueprint';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('vk-theme', next);
    syncMeta();
    showToast(`Theme: ${next === 'blueprint' ? 'Blueprint Dark' : 'Archival Paper'}`);
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Systems Blueprint Workbench (Sakuga Tabs + Progress + Button)
   -------------------------------------------------------------------------- */
function initWorkbench() {
  const nodesWrap = $('#wb-nodes');
  const inspector = $('#wb-inspector');
  const subtitle = $('#wb-subtitle');
  const stackWrap = $('#wb-stack');
  const traceBtn = $('#wb-trace-btn');
  const skTabs = $('#wb-sakuga-tabs');
  const progressWrap = $('#wb-progress-wrap');
  const traceDrawer = window.AmicroMorph?.initReasoningTrace?.();

  if (!nodesWrap || !inspector) return;

  let activeSystemKey = 'storm';
  let traceTimer = null;
  let hideProgressTimer = null;
  let isTracing = false;
  let progressEl = null;

  const unmountProgress = () => {
    clearTimeout(hideProgressTimer);
    hideProgressTimer = null;
    if (progressWrap) {
      progressWrap.innerHTML = '';
      progressWrap.hidden = true;
    }
    progressEl = null;
  };

  const stopTrace = (keepProgress = false) => {
    clearInterval(traceTimer);
    traceTimer = null;
    isTracing = false;
    traceBtn?.classList.remove('is-tracing');
    if (traceBtn) traceBtn.textContent = 'Simulate Trace';
    $$('.wb-node', nodesWrap).forEach((n) => n.classList.remove('is-active-trace'));
    if (!keepProgress) {
      unmountProgress();
    }
  };

  const renderInspector = (node, tracing = false) => {
    inspector.innerHTML = `
      <div class="wb-insp__head">
        <h3 class="wb-insp__title">${node.step} — ${node.name}</h3>
        <span class="wb-insp__badge">${tracing ? 'TRACING · ' : ''}${node.badge}</span>
      </div>
      <p class="wb-insp__desc">${node.desc}</p>
      <div class="wb-insp__io">
        <div><span>INPUT CONTRACT</span>${node.input}</div>
        <div><span>OUTPUT ARTIFACT</span>${node.output}</div>
      </div>
    `;
  };

  const renderSystem = (key) => {
    stopTrace(false);
    activeSystemKey = key;
    const sys = SYSTEMS[key];
    if (!sys) return;

    if (subtitle) subtitle.textContent = sys.subtitle;
    if (stackWrap) {
      stackWrap.innerHTML = sys.stack.map((t) => `<span>${t}</span>`).join('');
    }

    nodesWrap.innerHTML = sys.nodes
      .map(
        (node, idx) => `
        <button type="button" class="wb-node ${idx === 0 ? 'is-selected' : ''}" data-node-idx="${idx}">
          <span class="wb-node__step">${node.step}</span>
          <span class="wb-node__name">${node.name}</span>
        </button>`
      )
      .join('');

    renderInspector(sys.nodes[0]);
    traceDrawer?.render(
      sys.nodes.map((n) => `${n.step}: ${n.name} — ${n.output}`),
      sys.nodes.length,
      false
    );
  };

  nodesWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.wb-node');
    if (!btn) return;
    stopTrace(false);
    const idx = Number(btn.dataset.nodeIdx);
    $$('.wb-node', nodesWrap).forEach((n, i) => n.classList.toggle('is-selected', i === idx));
    renderInspector(SYSTEMS[activeSystemKey].nodes[idx]);
  });

  skTabs?.addEventListener('change', (e) => {
    const val = e.detail?.value || skTabs.value;
    if (val && SYSTEMS[val]) renderSystem(val);
  });

  traceBtn?.addEventListener('click', () => {
    if (isTracing) {
      stopTrace(false);
      return;
    }
    const sys = SYSTEMS[activeSystemKey];
    let step = 0;
    isTracing = true;
    traceBtn.classList.add('is-tracing');
    traceBtn.textContent = 'Stop Trace';

    unmountProgress();
    if (progressWrap) {
      progressWrap.hidden = false;
      progressEl = document.createElement('sakuga-progress');
      progressEl.id = 'wb-progress';
      progressEl.setAttribute('label', 'Pipeline Execution Trace');
      progressWrap.appendChild(progressEl);
      progressEl.addEventListener('sakuga:done', () => {
        if (traceBtn && typeof traceBtn.done === 'function') traceBtn.done();
        showToast(`${activeSystemKey.toUpperCase()} trace complete`);
        hideProgressTimer = setTimeout(() => {
          if (!isTracing) unmountProgress();
        }, 1600);
      });
    }
    traceDrawer?.setOpen(true);

    const stepLabels = sys.nodes.map((n) => `${n.step}: ${n.name} — ${n.output}`);
    const highlightStep = (i) => {
      $$('.wb-node', nodesWrap).forEach((n, idx) => {
        n.classList.toggle('is-active-trace', idx === i);
        n.classList.toggle('is-selected', idx === i);
      });
      renderInspector(sys.nodes[i], true);
      traceDrawer?.render(stepLabels, i, true);
      const frac = (i + 1) / sys.nodes.length;
      if (progressEl && typeof progressEl.set === 'function') progressEl.set(frac);
    };

    highlightStep(step);
    traceTimer = setInterval(() => {
      step += 1;
      if (step >= sys.nodes.length) {
        stopTrace(true);
        const lastIdx = sys.nodes.length - 1;
        $$('.wb-node', nodesWrap).forEach((n, idx) => n.classList.toggle('is-selected', idx === lastIdx));
        renderInspector(sys.nodes[lastIdx], false);
        traceDrawer?.render(stepLabels, sys.nodes.length, false);
        return;
      }
      highlightStep(step);
    }, 950);
  });

  renderSystem('storm');
}

/* --------------------------------------------------------------------------
   4. Dossier Case Study Tabs
   -------------------------------------------------------------------------- */
function initDossiers() {
  $$('.dossier').forEach((dossier) => {
    const tabs = $$('.d-tab', dossier);
    const panels = $$('.d-panel', dossier);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const show = p.dataset.panel === target;
          p.classList.toggle('is-active', show);
          p.hidden = !show;
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Capabilities Matrix Filtering (Real Hide/Show + Multi-Category Support)
   -------------------------------------------------------------------------- */
function initCapabilitiesFilter() {
  const buttons = $$('.filter-btn');
  const rows = $$('#capability-matrix .matrix__row');
  const statusEl = $('#capability-status');
  const pillCtrl = window.AmicroMorph?.initFilterSlidingPill?.();

  const applyFilter = (cat) => {
    let visibleCount = 0;
    rows.forEach((row) => {
      const cats = (row.dataset.cat || '').split(/\s+/).filter(Boolean);
      const match = cat === 'all' || cats.includes(cat);
      row.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (statusEl) {
      statusEl.textContent = `SHOWING ${visibleCount} OF ${rows.length} DISCIPLINES`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      pillCtrl?.moveTo(btn);
      applyFilter(cat);
    });
  });

  applyFilter('all');
}

/* --------------------------------------------------------------------------
   5B. GitHub Archive Domain Filtering
   -------------------------------------------------------------------------- */
function initRepoFilter() {
  const buttons = $$('[data-repo-filter]');
  const cards = $$('#repo-grid .repo-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.repoFilter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.repoCat === cat);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Modals (Command Palette RAG Retriever & Resume Preview)
   -------------------------------------------------------------------------- */
function openModal(id) {
  const modal = $(`#${id}`);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  if (id === 'resume-modal') {
    const frame = $('#resume-iframe');
    if (frame && !frame.getAttribute('src')) {
      frame.setAttribute('src', 'assets/Vijay_Kushwaha_AI_ML_Resume.pdf#view=FitH');
    }
  }
  if (id === 'cmd-modal') {
    const input = $('#cmd-input');
    if (input) {
      input.value = '';
      renderCmdResults('');
      setTimeout(() => input.focus(), 30);
    }
  }
}

function closeModal(id) {
  const modal = $(`#${id}`);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function renderCmdResults(query) {
  const container = $('#cmd-results');
  if (!container) return;

  const q = query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = KB_ITEMS.map((item) => {
    if (terms.length === 0) return { item, score: 1 };
    const hay = `${item.title} ${item.category} ${item.keywords} ${item.snippet}`.toLowerCase();
    let score = 0;
    terms.forEach((t) => {
      if (item.title.toLowerCase().includes(t)) score += 4;
      if (item.keywords.includes(t)) score += 3;
      if (hay.includes(t)) score += 1;
    });
    return { item, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    container.innerHTML = `<div class="cmd-item"><span class="cmd-item__title">No grounded matches for "${query}"</span><span class="cmd-item__snippet">Try searching: LangGraph, Qdrant, PGVector, RAGAS, MCP, Flow CFO, Vrinsoft, or MCA.</span></div>`;
    return;
  }

  container.innerHTML = scored
    .map(({ item }) => {
      if (item.action === 'download') {
        return `<a class="cmd-item" href="assets/Vijay_Kushwaha_AI_ML_Resume.pdf" download="Vijay_Kushwaha_AI_ML_Resume.pdf" data-cmd-item>
          <div class="cmd-item__top"><span class="cmd-item__title">${item.title}</span><span class="cmd-item__cat">${item.category}</span></div>
          <span class="cmd-item__snippet">${item.snippet}</span>
        </a>`;
      }
      const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
      return `<a class="cmd-item" href="${item.href}" ${attrs} data-cmd-item>
        <div class="cmd-item__top"><span class="cmd-item__title">${item.title}</span><span class="cmd-item__cat">${item.category}</span></div>
        <span class="cmd-item__snippet">${item.snippet}</span>
      </a>`;
    })
    .join('');

  $$('[data-cmd-item]', container).forEach((el) => {
    el.addEventListener('click', () => closeModal('cmd-modal'));
  });
}

function initModalsAndDrawer() {
  $('#open-cmd-btn')?.addEventListener('click', () => openModal('cmd-modal'));
  $('#hero-ask-btn')?.addEventListener('click', () => openModal('cmd-modal'));

  $('#open-resume-modal-btn')?.addEventListener('click', () => openModal('resume-modal'));
  $('#footer-preview-resume')?.addEventListener('click', () => openModal('resume-modal'));

  $('#cmd-input')?.addEventListener('input', (e) => renderCmdResults(e.target.value));
  $$('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const input = $('#cmd-input');
      if (!input) return;
      input.value = chip.dataset.query || '';
      renderCmdResults(input.value);
      input.focus();
    });
  });

  $$('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdModal = $('#cmd-modal');
      if (cmdModal?.hidden) openModal('cmd-modal');
      else closeModal('cmd-modal');
    }
    if (e.key === 'Escape') {
      closeModal('cmd-modal');
      closeModal('resume-modal');
      closeDrawer();
    }
  });

  // Mobile Drawer
  const drawer = $('#mobile-drawer');
  const menuBtn = $('#mobile-menu-btn');
  const openDrawer = () => {
    if (!drawer) return;
    drawer.hidden = false;
    menuBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    menuBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuBtn?.addEventListener('click', openDrawer);
  $('#close-drawer-btn')?.addEventListener('click', closeDrawer);
  $('[data-close-drawer]')?.addEventListener('click', closeDrawer);
  $$('[data-drawer-link]').forEach((a) => a.addEventListener('click', closeDrawer));
  $('#drawer-preview-resume')?.addEventListener('click', () => {
    closeDrawer();
    openModal('resume-modal');
  });
}

/* --------------------------------------------------------------------------
   7. Copy Buttons & Active Nav Highlight
   -------------------------------------------------------------------------- */
function initUtilities() {
  const dlAnchor = $('#resume-dl-anchor');
  ['hero-download-sk', 'contact-download-sk'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', () => {
      dlAnchor?.click();
      if (typeof btn.done === 'function') btn.done();
      showToast('Resume PDF download started');
    });
  });

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Highlight active section link on scroll
  const navLinks = $$('.nav__link');
  const sections = ['experience', 'systems', 'capabilities', 'credentials', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => {
              l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
  }
}

/* --------------------------------------------------------------------------
   8. Visitor Audience Lens (HR / Recruiters, Tech Leads, Product & Revenue)
   -------------------------------------------------------------------------- */
function initAudienceLens() {
  const bar = $('#lens-bar');
  const panel = $('#lens-panel');
  if (!bar || !panel || !LENS_CONTENT) return;

  const btns = $$('.lens-btn', bar);

  function renderLens(key) {
    const data = LENS_CONTENT[key] || LENS_CONTENT.overview;
    if (!data) return;

    btns.forEach((b) => {
      const active = b.dataset.lens === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    panel.replaceChildren();

    const badge = document.createElement('span');
    badge.className = 'mono-label lens-panel__badge';
    badge.textContent = data.badge;

    const headline = document.createElement('h2');
    headline.className = 'lens-panel__headline';
    headline.textContent = data.headline;

    const copy = document.createElement('p');
    copy.className = 'lens-panel__copy';
    copy.textContent = data.copy;

    const chips = document.createElement('div');
    chips.className = 'lens-panel__chips';
    data.highlights.forEach((txt) => {
      const chip = document.createElement('span');
      chip.className = 'lens-chip';
      chip.textContent = txt;
      chips.appendChild(chip);
    });

    const foot = document.createElement('div');
    foot.className = 'lens-panel__foot';
    const cta = document.createElement('a');
    cta.href = data.ctaHref;
    cta.className = 'lens-panel__cta';
    cta.textContent = data.ctaLabel;
    foot.appendChild(cta);

    panel.append(badge, headline, copy, chips, foot);
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderLens(btn.dataset.lens);
    });
  });

  renderLens('overview');
}

document.addEventListener('DOMContentLoaded', () => {
  window.AmicroMorph?.initDynamicIsland?.();
  window.AmicroMorph?.initScrollStagger?.();
  window.AmicroMorph?.initFloatingCursor?.();
  initTheme();
  initAudienceLens();
  initWorkbench();
  initDossiers();
  initCapabilitiesFilter();
  initRepoFilter();
  initModalsAndDrawer();
  initUtilities();
});
})();
