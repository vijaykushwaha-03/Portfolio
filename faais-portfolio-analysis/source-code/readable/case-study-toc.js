import './WorkSection.astro_astro_type_script_index_0_lang.BYA5JXeg.js';
const o = Array.from(document.querySelectorAll('[data-toc-target]'));
if (o.length && 'IntersectionObserver' in window) {
  const n = o.map((t) => document.getElementById(t.dataset.tocTarget || '')).filter((t) => !!t),
    i = (t) => {
      for (const e of o)
        e.dataset.tocTarget === t
          ? e.setAttribute('aria-current', 'true')
          : e.removeAttribute('aria-current');
    },
    s = new IntersectionObserver(
      (t) => {
        const e = t
          .filter((r) => r.isIntersecting)
          .sort((r, c) => r.boundingClientRect.top - c.boundingClientRect.top);
        e[0]?.target.id && i(e[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 },
    );
  n.forEach((t) => s.observe(t));
}
