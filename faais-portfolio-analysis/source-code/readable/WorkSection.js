function j() {
  if (typeof document > 'u' || document.getElementById('media-lightbox')) return;
  const e = document.createElement('dialog');
  ((e.id = 'media-lightbox'),
    (e.className = 'media-lightbox'),
    e.setAttribute('aria-modal', 'true'),
    e.setAttribute('aria-labelledby', 'lightbox-title'),
    (e.hidden = !0),
    (e.innerHTML = `
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <div class="lightbox-panel" role="document">
      <header class="lightbox-header">
        <div class="lightbox-titles">
          <span class="lightbox-kind" id="lightbox-kind"></span>
          <h2 class="lightbox-title" id="lightbox-title"></h2>
        </div>
        <div class="lightbox-nav" id="lightbox-nav" hidden>
          <div class="lightbox-tabs" id="lightbox-tabs" role="tablist" aria-label="Switch project visual"></div>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="lightbox-btn" data-zoom-out aria-label="Zoom out">-</button>
          <span class="lightbox-zoom-readout tabular" id="lightbox-zoom-readout">100%</span>
          <button type="button" class="lightbox-btn" data-zoom-in aria-label="Zoom in">+</button>
          <button type="button" class="lightbox-btn" data-zoom-reset aria-label="Reset zoom and position">Reset</button>
          <button type="button" class="lightbox-btn lightbox-btn--close" data-lightbox-close aria-label="Close viewer">Close ×</button>
        </div>
      </header>
      <div class="lightbox-viewport" id="lightbox-viewport">
        <div class="lightbox-canvas" id="lightbox-canvas"></div>
      </div>
    </div>
  `),
    document.body.appendChild(e));
  const Y = e.querySelector('#lightbox-title'),
    z = e.querySelector('#lightbox-kind'),
    D = e.querySelector('#lightbox-zoom-readout'),
    c = e.querySelector('#lightbox-viewport'),
    h = e.querySelector('#lightbox-canvas'),
    K = e.querySelector('[data-zoom-in]'),
    X = e.querySelector('[data-zoom-out]'),
    F = e.querySelector('[data-zoom-reset]'),
    R = e.querySelector('.lightbox-btn--close'),
    k = e.querySelector('#lightbox-nav'),
    A = e.querySelector('#lightbox-tabs');
  let n = [],
    u = 0,
    a = 1,
    g = 0,
    f = 0,
    x = !1,
    T = 0,
    I = 0,
    _ = 0,
    $ = 0,
    S = null,
    N = '';
  const L = () => {
      D.setAttribute('aria-live', 'polite');
      const t = Math.max(0, c.clientWidth * (a - 1) * 0.65),
        o = Math.max(0, c.clientHeight * (a - 1) * 0.65);
      ((g = Math.max(-t, Math.min(t, g))),
        (f = Math.max(-o, Math.min(o, f))),
        (h.style.transform = `translate3d(${g.toFixed(1)}px, ${f.toFixed(1)}px, 0) scale(${a.toFixed(3)})`),
        (D.textContent = `${Math.round(a * 100)}%`),
        c.classList.toggle('is-zoomed', a > 1.01));
    },
    p = (t) => {
      ((a = Math.max(1, Math.min(3.5, t))), a <= 1.01 && ((a = 1), (g = 0), (f = 0)), L());
    },
    q = () => {
      if (e.hidden && !e.open) return;
      if (e.open)
        try {
          e.close();
        } catch {}
      ((e.hidden = !0),
        e.classList.remove('is-open'),
        (h.textContent = ''),
        h.classList.remove('is-svg'),
        (A.textContent = ''),
        (k.hidden = !0));
      const t = n[u] && !n[u].closest('[hidden]') ? n[u] : S;
      ((n = []),
        (document.body.style.overflow = N),
        window.__STUDIO_LENIS__?.start?.(),
        t && document.body.contains(t) && !t.closest('[hidden]') && t.focus({ preventScroll: !0 }),
        (S = null));
    },
    O = (t, o) => {
      const s = t.closest('[data-plate-panel]')?.getAttribute('data-plate-panel');
      return s === 'artwork'
        ? 'Artwork'
        : s === 'architecture'
          ? 'Architecture'
          : s === 'ui'
            ? 'Preview'
            : (t.getAttribute('data-lightbox-kind') || '').split('·')[0].trim() || `View ${o + 1}`;
    },
    B = (t) => {
      const o = t.getAttribute('data-lightbox-title') || 'Project view',
        b = t.getAttribute('data-lightbox-kind') || '';
      ((Y.textContent = o),
        (z.textContent = b),
        (z.hidden = !b),
        (h.textContent = ''),
        h.classList.remove('is-svg'),
        (a = 1),
        (g = 0),
        (f = 0));
      const s = t.querySelector('svg.schematic-svg'),
        i = t.querySelector('img');
      if (s) {
        const r = s.cloneNode(!0);
        (r.classList.add('lightbox-svg'),
          r.removeAttribute('width'),
          r.removeAttribute('height'),
          r.setAttribute('preserveAspectRatio', 'xMidYMid meet'));
        const v = new Map();
        if (
          (r.querySelectorAll('[id]').forEach((y) => {
            const d = y.getAttribute('id');
            if (d) {
              const E = `lb-${d}-${Math.random().toString(36).slice(2, 7)}`;
              (v.set(d, E), y.setAttribute('id', E));
            }
          }),
          v.size)
        ) {
          const y = ['marker-end', 'marker-start', 'fill', 'stroke', 'clip-path', 'mask', 'filter'];
          r.querySelectorAll('*').forEach((d) => {
            for (const E of y) {
              const C = d.getAttribute(E);
              if (!C) continue;
              let w = C;
              (v.forEach((U, V) => {
                w = w.replace(`url(#${V})`, `url(#${U})`);
              }),
                w !== C && d.setAttribute(E, w));
            }
          });
        }
        (h.classList.add('is-svg'), h.appendChild(r));
      } else if (i) {
        const r = t.querySelector('picture[data-theme-art]'),
          v = document.documentElement.dataset.theme === 'dark',
          y = (r && (r.getAttribute(v ? 'data-src-dark' : 'data-src-light') || i.currentSrc)) || i.src,
          d = document.createElement('img');
        ((d.className = 'lightbox-img'), (d.src = y), (d.alt = i.alt), h.appendChild(d));
      } else return !1;
      const l = t.closest('[data-plate-group]'),
        m = t.closest('[data-plate-panel]')?.getAttribute('data-plate-panel');
      return (
        l && m && l.querySelector(`[data-plate-tab="${m}"]`)?.click(),
        Array.from(A.querySelectorAll('.lightbox-nav-tab')).forEach((r, v) => {
          r.setAttribute('aria-selected', v === u ? 'true' : 'false');
        }),
        L(),
        !0
      );
    },
    M = (t) => {
      n.length && ((u = ((t % n.length) + n.length) % n.length), B(n[u]));
    },
    G = (t) => {
      S = t;
      const o = t.closest('[data-plate-group], [data-case-gallery]');
      if (
        ((n = o ? Array.from(o.querySelectorAll('[data-lightbox-trigger]')) : [t]),
        (u = Math.max(0, n.indexOf(t))),
        (A.textContent = ''),
        n.length > 1
          ? (n.forEach((s, i) => {
              const l = document.createElement('button');
              ((l.type = 'button'),
                (l.className = 'lightbox-nav-tab'),
                l.setAttribute('role', 'tab'),
                l.setAttribute('aria-selected', i === u ? 'true' : 'false'),
                (l.textContent = O(s, i)),
                l.addEventListener('click', () => M(i)),
                A.appendChild(l));
            }),
            (k.hidden = !1))
          : (k.hidden = !0),
        !B(t))
      )
        return;
      if (
        ((N = document.body.style.overflow),
        (document.body.style.overflow = 'hidden'),
        window.__STUDIO_LENIS__?.stop?.(),
        (e.hidden = !1),
        !e.open && typeof e.showModal == 'function')
      )
        try {
          e.showModal();
        } catch {}
      (requestAnimationFrame(() => e.classList.add('is-open')), R.focus());
    };
  (e.addEventListener('cancel', (t) => {
    (t.preventDefault(), q());
  }),
    e.addEventListener('click', (t) => {
      const o = t.target;
      o &&
        (o.closest('[data-lightbox-close]')
          ? q()
          : o === K
            ? p(a + 0.5)
            : o === X
              ? p(a - 0.5)
              : o === F && p(1));
    }),
    c.addEventListener('dblclick', () => {
      p(a > 1.2 ? 1 : 2);
    }),
    c.addEventListener(
      'wheel',
      (t) => {
        if (e.hidden) return;
        t.preventDefault();
        const o = t.deltaY < 0 ? 0.25 : -0.25;
        p(a + o);
      },
      { passive: !1 },
    ),
    c.addEventListener('pointerdown', (t) => {
      a <= 1.01 ||
        ((x = !0),
        (T = t.clientX),
        (I = t.clientY),
        (_ = g),
        ($ = f),
        c.setPointerCapture?.(t.pointerId),
        c.classList.add('is-panning'));
    }),
    c.addEventListener('pointermove', (t) => {
      x && ((g = _ + (t.clientX - T)), (f = $ + (t.clientY - I)), L());
    }));
  const P = () => {
    x && ((x = !1), c.classList.remove('is-panning'));
  };
  (c.addEventListener('pointerup', P),
    c.addEventListener('pointercancel', P),
    document.addEventListener('keydown', (t) => {
      if (e.hidden) return;
      if (t.key === 'Escape') {
        (t.preventDefault(), q());
        return;
      }
      if (t.key === '+' || t.key === '=') {
        (t.preventDefault(), p(a + 0.35));
        return;
      }
      if (t.key === '-') {
        (t.preventDefault(), p(a - 0.35));
        return;
      }
      if (t.key === '0') {
        (t.preventDefault(), p(1));
        return;
      }
      const o = t.target,
        b = !!(o && (o.tagName === 'INPUT' || o.tagName === 'TEXTAREA' || o.isContentEditable));
      if (t.key === 'ArrowLeft' && n.length > 1 && !x && !b) {
        (t.preventDefault(), M(u - 1));
        return;
      }
      if (t.key === 'ArrowRight' && n.length > 1 && !x && !b) {
        (t.preventDefault(), M(u + 1));
        return;
      }
      if (t.key === 'Tab') {
        const s = Array.from(e.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        if (!s.length) return;
        const i = s[0],
          l = s[s.length - 1],
          m = document.activeElement;
        !!(m && e.contains(m))
          ? t.shiftKey && m === i
            ? (t.preventDefault(), l.focus())
            : !t.shiftKey && m === l && (t.preventDefault(), i.focus())
          : (t.preventDefault(), (t.shiftKey ? l : i).focus());
      }
    }),
    document.addEventListener('click', (t) => {
      const b = t.target?.closest('[data-lightbox-trigger]');
      b && (t.preventDefault(), G(b));
    }));
}
j();
