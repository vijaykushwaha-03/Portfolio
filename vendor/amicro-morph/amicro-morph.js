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

  function initFloatingCursor() {
    const fine = window.matchMedia?.('(pointer: fine) and (hover: hover)')?.matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (!fine || reduced) return null;

    let cursor = document.getElementById('amicro-cursor');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.id = 'amicro-cursor';
      cursor.className = 'amicro-cursor is-enabled';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.innerHTML =
        '<div class="amicro-cursor__ring"><span class="amicro-cursor__label"></span></div><div class="amicro-cursor__dot"></div>';
      document.body.appendChild(cursor);
    } else {
      cursor.classList.add('is-enabled');
    }

    const dot = cursor.querySelector('.amicro-cursor__dot');
    const ring = cursor.querySelector('.amicro-cursor__ring');
    const labelEl = cursor.querySelector('.amicro-cursor__label');

    let mx = -100, my = -100, rx = -100, ry = -100;
    let rafId = null;

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (ring) {
        const scale = cursor.classList.contains('is-down') ? ' scale(0.84)' : '';
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)${scale}`;
      }
      if (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (e.clientX <= 0 && e.clientY <= 0) return;
      mx = e.clientX;
      my = e.clientY;
      if (!cursor.classList.contains('is-visible')) {
        rx = mx;
        ry = my;
        cursor.classList.add('is-visible');
      }

      const noCursor = e.target?.closest?.('[data-no-cursor]');
      if (noCursor) {
        cursor.classList.remove('is-visible', 'is-hover', 'is-pill');
        if (labelEl) labelEl.textContent = '';
        return;
      }

      const target = e.target?.closest?.('[data-cursor], a, button, sakuga-button, sakuga-tabs, sakuga-tooltip, .wb-node, .repo-card, .cert-card');
      const customLabel = target?.getAttribute?.('data-cursor');
      if (customLabel) {
        cursor.classList.add('is-pill');
        cursor.classList.remove('is-hover');
        if (labelEl) labelEl.textContent = customLabel;
      } else if (target) {
        cursor.classList.add('is-hover');
        cursor.classList.remove('is-pill');
        if (labelEl) labelEl.textContent = '';
      } else {
        cursor.classList.remove('is-hover', 'is-pill');
        if (labelEl) labelEl.textContent = '';
      }
      kick();
    }, { passive: true });

    document.addEventListener('pointerdown', () => cursor.classList.add('is-down'), { passive: true });
    document.addEventListener('pointerup', () => cursor.classList.remove('is-down'), { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible', 'is-hover', 'is-pill'));
    return cursor;
  }

  global.AmicroMorph = {
    initDynamicIsland,
    initReasoningTrace,
    initFilterSlidingPill,
    initScrollStagger,
    initFloatingCursor
  };
})(window);
