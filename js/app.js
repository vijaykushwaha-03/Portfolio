(function () {
  const { SYSTEMS, LENS_CONTENT, searchPortfolio } = window.__VK_DATA || {
    SYSTEMS: {},
    LENS_CONTENT: {},
    searchPortfolio: () => []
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
  const systemTabs = $('#wb-system-tabs');
  const progressWrap = $('#wb-progress-wrap');
  const traceDrawer = window.AmicroMorph?.initReasoningTrace?.();

  if (!nodesWrap || !inspector) return;

  let activeSystemKey = 'storm';
  let traceTimer = null;
  let hideProgressTimer = null;
  let isTracing = false;
  let progressEl = null;
  const labMap = $('#lab-map');
  const symbols = {
    scope: 'M4 5l8-3 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11z M8 12l3 3 5-6',
    search: 'M16 16l5 5 M18 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0z',
    graph: 'M4 12l8-8 8 8-8 8z M4 12h16 M12 4v16',
    gate: 'M3 7h10m4 0h4 M3 17h4m4 0h10 M13 4v6 M7 14v6',
    pulse: 'M2 13h4l3-8 5 15 3-8h5',
    docs: 'M5 3h10l4 4v14H5z M14 3v6h5 M8 12h8m-8 4h6',
    ranks: 'M4 6h16 M4 12h12 M4 18h7',
    store: 'M4 6q8-6 16 0v12q-8 6-16 0z M4 6q8 6 16 0 M4 12q8 6 16 0',
    bars: 'M3 20h18 M6 17v-5m6 5V4m6 13V8',
    split: 'M4 12h5l7-7h4 M9 12l7 7h4',
  };
  const projects = {
    storm: {name:'Storm AI', icons:['scope','search','graph','gate','pulse']},
    divers: {name:'DiversAbilities', icons:['docs','search','ranks','store','pulse']},
    flow: {name:'Flow CFO', icons:['bars','graph','split','gate','store']},
  };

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
    const nodes = SYSTEMS[activeSystemKey].nodes;
    const selected = nodes.indexOf(node);
    $('#lab-position').textContent = String(selected + 1).padStart(2, '0') + ' / ' + String(nodes.length).padStart(2, '0');
    $$('.wb-node', nodesWrap).forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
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
    const project = projects[key];
    labMap.dataset.system = key;
    document.getElementById('lab-device-mark').setAttribute('href', '#mark-' + key);
    $('#lab-project').textContent = project.name;
    $('.workbench__jump').href = '#dossier-' + key;

    if (subtitle) subtitle.textContent = sys.subtitle;
    if (stackWrap) {
      stackWrap.innerHTML = sys.stack.map((t) => `<span>${t}</span>`).join('');
    }

    nodesWrap.innerHTML = sys.nodes
      .map(
        (node, idx) => `
        <button type="button" class="wb-node ${idx === 0 ? 'is-selected' : ''}" data-node-idx="${idx}" aria-controls="wb-inspector" aria-label="${node.step} — ${node.name}" title="${node.name}">
          <span class="lab-node-icon"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[project.icons[idx]]}"/></svg></span>
          <span class="wb-node__step">${node.step}</span><span class="wb-node__name">${node.name}</span>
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

  systemTabs?.addEventListener('change', (e) => {
    const val = e.detail.value;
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
  $$('.dossier').forEach((dossier, index) => {
    const tabs = $$('.d-tab', dossier);
    const panels = $$('.d-panel', dossier);

    tabs.forEach((tab) => {
      const panel = panels.find((item) => item.dataset.panel === tab.dataset.tab);
      tab.id = `dossier-${index}-${tab.dataset.tab}-tab`;
      panel.id = `dossier-${index}-${tab.dataset.tab}-panel`;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.setAttribute('aria-controls', panel.id);
      updateTab(tab, tab.getAttribute('aria-selected') === 'true');
    });
    bindTabs(tabs, (tab) => {
      tabs.forEach((item) => updateTab(item, item === tab));
      panels.forEach((panel) => {
        const show = panel.dataset.panel === tab.dataset.tab;
        panel.classList.toggle('is-active', show);
        panel.hidden = !show;
      });
    });
  });
}

function updateTab(tab, active) {
  tab.classList.toggle('is-active', active);
  tab.setAttribute('aria-selected', String(active));
  tab.tabIndex = active ? 0 : -1;
}

function bindTabs(tabs, select) {
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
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
let dialogOpener;

function openModal(id, opener = document.activeElement) {
  const modal = $(`#${id}`);
  if (!modal || modal.open) return;
  const previous = $('dialog[open]');
  if (previous) closeModal(previous.id);
  dialogOpener = opener;
  modal.hidden = false;
  modal.showModal();
  document.body.style.overflow = 'hidden';
  if (id === 'mobile-drawer') $('#mobile-menu-btn')?.setAttribute('aria-expanded', 'true');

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
      input.focus();
    }
  }
}

function closeModal(id) {
  const modal = $(`#${id}`);
  if (!modal?.open) return;
  const opener = dialogOpener;
  dialogOpener = null;
  modal.close();
  modal.hidden = true;
  document.body.style.overflow = '';
  if (id === 'mobile-drawer') $('#mobile-menu-btn')?.setAttribute('aria-expanded', 'false');
  opener?.focus({ preventScroll: true });
}

function renderCmdResults(query) {
  const container = $('#cmd-results');
  if (!container) return;

  const scored = searchPortfolio(query);

  if (scored.length === 0) {
    const item = document.createElement('div');
    item.className = 'cmd-item';
    const title = document.createElement('span');
    title.className = 'cmd-item__title';
    title.textContent = `No grounded matches for "${query}"`;
    const hint = document.createElement('span');
    hint.className = 'cmd-item__snippet';
    hint.textContent = 'Try searching for LangGraph, Qdrant, PGVector, RAGAS, MCP, Flow CFO, Vrinsoft, or MCA.';
    item.append(title, hint);
    container.replaceChildren(item);
    return;
  }

  const results = scored.map(({ item }) => {
    const link = document.createElement('a');
    link.className = 'cmd-item';
    link.dataset.cmdItem = '';
    link.href = item.href || 'assets/Vijay_Kushwaha_AI_ML_Resume.pdf';
    if (item.action === 'download') link.download = 'Vijay_Kushwaha_AI_ML_Resume.pdf';
    if (item.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    const top = document.createElement('div');
    top.className = 'cmd-item__top';
    const title = document.createElement('span');
    title.className = 'cmd-item__title';
    title.textContent = item.title;
    const category = document.createElement('span');
    category.className = 'cmd-item__cat';
    category.textContent = item.category;
    const snippet = document.createElement('span');
    snippet.className = 'cmd-item__snippet';
    snippet.textContent = item.snippet;
    top.append(title, category);
    link.append(top, snippet);
    link.addEventListener('click', () => closeModal('cmd-modal'));
    return link;
  });
  container.replaceChildren(...results);
}

function initModalsAndDrawer() {
  $('#open-cmd-btn')?.addEventListener('click', () => openModal('cmd-modal'));
  $('#hero-ask-btn')?.addEventListener('click', () => openModal('cmd-modal'));

  $('#open-resume-modal-btn')?.addEventListener('click', () => openModal('resume-modal'));
  $('#footer-preview-resume')?.addEventListener('click', () => openModal('resume-modal'));
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-preview-resume]');
    if (trigger) openModal('resume-modal', trigger);
  });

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
  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeModal(dialog.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdModal = $('#cmd-modal');
      if ($('dialog[open]:not(#cmd-modal)')) return;
      if (cmdModal?.open) closeModal('cmd-modal');
      else openModal('cmd-modal');
    }
  });

  // Mobile Drawer
  const menuBtn = $('#mobile-menu-btn');
  const closeDrawer = () => closeModal('mobile-drawer');

  menuBtn?.addEventListener('click', () => openModal('mobile-drawer', menuBtn));
  matchMedia('(max-width: 1100px)').addEventListener('change', event => {
    if (!event.matches && $('#mobile-drawer')?.open) {
      closeDrawer();
      ($('.nav__link.is-active') || $('.nav__link'))?.focus({ preventScroll: true });
    }
  });
  $('#close-drawer-btn')?.addEventListener('click', closeDrawer);
  $('[data-close-drawer]')?.addEventListener('click', closeDrawer);
  $$('[data-drawer-link]').forEach((a) => a.addEventListener('click', closeDrawer));
  $('#drawer-preview-resume')?.addEventListener('click', () => {
    closeDrawer();
    openModal('resume-modal', menuBtn);
  });
}

/* --------------------------------------------------------------------------
   7. Copy Buttons & Active Nav Highlight
   -------------------------------------------------------------------------- */
function initUtilities() {

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch {}
        ta.remove();
        btn.focus();
        if (!copied) { showToast(`Copy manually: ${value}`); return; }
      }
      showToast(`Copied: ${value}`);
      btn.dispatchEvent(new Event('aura-copy', {bubbles:true}));
    });
  });

  // Highlight active section link on scroll
  const navLinks = $$('.nav__link');
  const sections = ['experience', 'systems', 'capabilities', 'credentials', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Set();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const current = sections.find(section => visible.has(section));
        navLinks.forEach(link => {
          const active = current && link.hash === '#' + current.id;
          link.classList.toggle('is-active', Boolean(active));
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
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
      updateTab(b, active);
    });
    panel.setAttribute('aria-labelledby', `lens-${key}-tab`);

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
    btn.id = `lens-${btn.dataset.lens}-tab`;
    btn.setAttribute('aria-controls', panel.id);
  });
  panel.setAttribute('role', 'tabpanel');
  bindTabs(btns, (btn) => renderLens(btn.dataset.lens));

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
