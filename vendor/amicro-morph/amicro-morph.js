/**
 * Amicro Micro-Transitions & Morphing Controller (Zero-Build Vanilla JS)
 * Adapted from Subhan-code/Amicro--Micro-transitions- (MIT)
 */
(function (global) {
  'use strict';

  function initDynamicIsland() {
    const island = document.getElementById('amicro-island');
    const trigger = document.getElementById('amicro-island-trigger');
    if (!island || !trigger) return;

    const setExpanded = (next) => {
      island.classList.toggle('is-expanded', next);
      trigger.setAttribute('aria-expanded', String(next));
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setExpanded(!island.classList.contains('is-expanded'));
    });

    document.addEventListener('click', (e) => {
      if (island.classList.contains('is-expanded') && !island.contains(e.target)) {
        setExpanded(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && island.classList.contains('is-expanded')) {
        setExpanded(false);
      }
    });
  }

  function initReasoningTrace() {
    const root = document.getElementById('amicro-trace');
    const toggle = document.getElementById('amicro-trace-toggle');
    const copyBtn = document.getElementById('amicro-trace-copy');
    const titleEl = document.getElementById('amicro-trace-title');
    const stepsEl = document.getElementById('amicro-trace-steps');

    if (!root || !toggle || !stepsEl) return;

    let currentSteps = [];

    toggle.addEventListener('click', () => {
      const open = !root.classList.contains('is-open');
      root.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });

    copyBtn?.addEventListener('click', async () => {
      const text = currentSteps.map((s, i) => `${i + 1}. ${s}`).join('\n');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      copyBtn.classList.add('is-copied');
      const label = copyBtn.querySelector('.copy-label');
      if (label) label.textContent = 'Copied';
      document.getElementById('sk-toast')?.show?.('Copied reasoning trace');
      setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (label) label.textContent = 'Copy trace';
      }, 1800);
    });

    return {
      render(steps, activeIndex = steps.length, streaming = false) {
        currentSteps = steps;
        root.classList.toggle('is-streaming', streaming);
        if (titleEl) {
          titleEl.textContent = streaming
            ? `Thinking in progress · step ${Math.min(activeIndex + 1, steps.length)}/${steps.length}`
            : `Reasoning Trace · ${steps.length} verified stages`;
        }
        stepsEl.innerHTML = steps
          .map((label, idx) => {
            const done = idx < activeIndex;
            const active = streaming && idx === activeIndex;
            const cls = done ? 'is-done' : active ? 'is-active' : '';
            const glyph = done ? '✓' : active ? '●' : String(idx + 1);
            return `<div class="amicro-trace__step ${cls}">
              <span class="amicro-trace__dot" aria-hidden="true">${glyph}</span>
              <span>${label}</span>
            </div>`;
          })
          .join('');
      },
      setOpen(open) {
        root.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      }
    };
  }

  function initFilterSlidingPill() {
    const bar = document.querySelector('.filter-bar');
    const pill = document.getElementById('amicro-filter-pill');
    if (!bar || !pill) return null;

    const moveTo = (btn) => {
      if (!btn || getComputedStyle(pill).display === 'none') return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    };

    const active = bar.querySelector('.filter-btn.is-active');
    if (active) requestAnimationFrame(() => moveTo(active));
    window.addEventListener('resize', () => {
      const cur = bar.querySelector('.filter-btn.is-active');
      if (cur) moveTo(cur);
    });

    return { moveTo };
  }

  function initScrollStagger() {
    const els = Array.from(document.querySelectorAll('.amicro-stagger'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min((idx % 4) * 15, 45)}ms`;
      obs.observe(el);
    });
  }

  global.AmicroMorph = {
    initDynamicIsland,
    initReasoningTrace,
    initFilterSlidingPill,
    initScrollStagger
  };
})(window);
