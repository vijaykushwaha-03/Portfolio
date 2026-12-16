export function initMotion() {
  const root = document.documentElement;
  const reduced =
    root.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settled = reduced || root.dataset.introMode === 'settled';

  if (!reduced) root.classList.add('motion-ready');
  if (settled) root.classList.add('intro-settled');

  const scrollInvite = document.getElementById('scroll-invite');
  const siteHeader = document.getElementById('site-header');
  const siteCapsule = document.getElementById('site-nav');
  const navSectionLinks = Array.from(document.querySelectorAll('.site-capsule a[data-nav-section]'));
  const contextualNavLink = document.querySelector('.site-capsule a[data-nav-slot="contextual"]');
  const contextualNavLabel = contextualNavLink?.querySelector('[data-nav-label]');
  const mobileNavMq = window.matchMedia('(max-width: 959px)');
  const homeSections = [
    { id: 'work', key: 'work' },
    { id: 'approach', key: 'work' },
    { id: 'about', key: 'lab' },
    { id: 'contact', key: 'contact' },
  ];

  let prevScrollY = window.scrollY || 0;
  let scrollDirAccum = 0;
  let navHidden = false;
  let suppressHideUntil = 0;
  let contextualIsOverview = false;

  const setNavHidden = (hidden) => {
    if (!siteHeader || !siteCapsule) return;
    const pop = document.getElementById('nav-settings-popover');
    const popOpen = Boolean(pop && !pop.hidden);
    const hasFocus = siteHeader.contains(document.activeElement);
    const nextHidden = Boolean(hidden) && !popOpen && !hasFocus;
    if (navHidden === nextHidden) return;
    navHidden = nextHidden;
    siteHeader.classList.toggle('is-nav-hidden', navHidden);
    siteCapsule.toggleAttribute('inert', navHidden);
  };

  if (siteHeader) {
    siteHeader.addEventListener('focusin', () => setNavHidden(false));
  }

  const syncContextualMobileNav = (y, activeKey) => {
    if (!contextualNavLink) return;
    const isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';
    if (!isHome || !mobileNavMq.matches) {
      if (contextualIsOverview) {
        contextualIsOverview = false;
        contextualNavLink.setAttribute('href', '/#work');
        contextualNavLink.setAttribute('data-nav-section', 'work');
        contextualNavLink.setAttribute('aria-label', 'Work');
        if (contextualNavLabel) contextualNavLabel.textContent = 'Work';
        else contextualNavLink.textContent = 'Work';
      }
      return;
    }

    const vh = window.innerHeight || 900;
    const workEl = document.getElementById('work');
    const enterOverviewY = workEl ? workEl.getBoundingClientRect().top + y : 560;
    const exitOverviewY = enterOverviewY - 48;
    const marker = y + vh * 0.34;
    const hash = window.location.hash;

    let wantOverview = contextualIsOverview;
    if (y <= 48 && (!hash || hash === '#assistant' || hash === '#top')) {
      wantOverview = false;
    } else if (
      activeKey === 'work' ||
      activeKey === 'lab' ||
      activeKey === 'contact' ||
      marker >= enterOverviewY
    ) {
      wantOverview = true;
    } else if (marker < exitOverviewY) {
      wantOverview = false;
    }

    if (wantOverview === contextualIsOverview) return;
    contextualIsOverview = wantOverview;
    if (wantOverview) {
      contextualNavLink.setAttribute('href', '#top');
      contextualNavLink.setAttribute('data-nav-section', 'home');
      contextualNavLink.setAttribute('aria-label', 'Return to overview');
      if (contextualNavLabel) contextualNavLabel.textContent = 'Overview';
      else contextualNavLink.textContent = 'Overview';
    } else {
      contextualNavLink.setAttribute('href', '/#work');
      contextualNavLink.setAttribute('data-nav-section', 'work');
      contextualNavLink.setAttribute('aria-label', 'Work');
      if (contextualNavLabel) contextualNavLabel.textContent = 'Work';
      else contextualNavLink.textContent = 'Work';
    }
  };

  const syncActiveNav = (y) => {
    if (!navSectionLinks.length) return;
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') return;
    let activeKey = '';
    const vh = window.innerHeight || 900;
    const contactEl = document.getElementById('contact');
    if (contactEl && y + vh >= document.documentElement.scrollHeight - 140) {
      activeKey = 'contact';
    } else {
      const marker = y + vh * 0.34;
      for (const s of homeSections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (marker >= top) activeKey = s.key;
      }
    }
    syncContextualMobileNav(y, activeKey);
    for (const a of navSectionLinks) {
      a.classList.toggle('is-active', a.getAttribute('data-nav-section') === activeKey);
    }
  };

  const syncScrollVars = () => {
    const y = Math.max(0, window.scrollY || 0);
    const dy = y - prevScrollY;
    prevScrollY = y;
    const norm = Math.max(0, Math.min(1, y / Math.max(window.innerHeight * 0.85, 420)));
    root.style.setProperty('--hero-scroll', norm.toFixed(4));
    if (scrollInvite) scrollInvite.classList.toggle('is-scrolled', y > 72);
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);

    if (y <= 48) {
      scrollDirAccum = 0;
      setNavHidden(false);
    } else if (performance.now() >= suppressHideUntil && Math.abs(dy) >= 0.5) {
      if ((dy > 0 && scrollDirAccum < 0) || (dy < 0 && scrollDirAccum > 0)) {
        scrollDirAccum = 0;
      }
      scrollDirAccum += dy;
      if (scrollDirAccum > 18) {
        setNavHidden(true);
        scrollDirAccum = 0;
      } else if (scrollDirAccum < -12) {
        setNavHidden(false);
        scrollDirAccum = 0;
      }
    }
    syncActiveNav(y);
  };
  syncScrollVars();
  mobileNavMq.addEventListener?.('change', () => syncScrollVars());

  let lenis = null;
  let lastSyncY = -1;
  const syncScrollDeduplicated = () => {
    const curY = Math.max(0, window.scrollY || 0);
    if (lastSyncY >= 0 && Math.abs(curY - lastSyncY) < 0.1) return;
    lastSyncY = curY;
    syncScrollVars();
  };
  const onNativeScroll = () => syncScrollDeduplicated();
  window.addEventListener('scroll', onNativeScroll, { passive: true });

  const smoothScrollToAnchor = (anchorEl) => {
    if (!anchorEl) return false;
    let url;
    try {
      url = new URL(anchorEl.href, window.location.href);
    } catch {
      return false;
    }
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) {
      return false;
    }

    const hash = url.hash;
    let targetId = '';
    try {
      targetId = decodeURIComponent(hash.slice(1));
    } catch {
      return false;
    }
    const target = hash === '#top' ? 0 : document.getElementById(targetId);
    if (target === null) return false;

    suppressHideUntil = performance.now() + 700;
    setNavHidden(false);
    const headerTop = siteHeader ? parseFloat(getComputedStyle(siteHeader).top) || 10 : 10;
    const headerHeight = siteHeader ? Math.round(siteHeader.getBoundingClientRect().height + headerTop) : 64;
    let cssSubtracted = 0;
    if (target && typeof target !== 'number') {
      const htmlPad = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const elMargin = parseFloat(getComputedStyle(target).scrollMarginTop);
      cssSubtracted = (Number.isNaN(htmlPad) ? 0 : htmlPad) + (Number.isNaN(elMargin) ? 0 : elMargin);
    }
    // Compensate for Lenis's internal scrollMarginTop + scrollPaddingTop deduction so visible floating capsule + 18px clearance is exact
    const anchorOffset = cssSubtracted - (headerHeight + 18);
    const curReduced =
      root.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canUseLenis = Boolean(
      lenis && typeof lenis.scrollTo === 'function' && !lenis.isStopped && !curReduced,
    );
    if (canUseLenis) {
      lenis.scrollTo(target, { duration: 0.95, offset: target === 0 ? 0 : anchorOffset });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: curReduced ? 'auto' : 'smooth' });
    } else {
      target.scrollIntoView({ behavior: curReduced ? 'auto' : 'smooth', block: 'start' });
    }

    if (target && typeof target !== 'number') {
      try {
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }
        target.focus({ preventScroll: true });
      } catch {}
    }

    try {
      if (window.location.hash !== hash) {
        history.pushState(null, '', hash);
      }
    } catch {}
    return true;
  };

  window.__STUDIO_SCROLL_TO__ = (hashTarget) => {
    const fakeAnchor = { href: new URL(hashTarget, window.location.href).href };
    return smoothScrollToAnchor(fakeAnchor);
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = e.target;
    const link = target instanceof Element ? target.closest('a[href*="#"]') : null;
    if (!link) return;
    if (smoothScrollToAnchor(link)) {
      e.preventDefault();
    }
  });

  if (!reduced) {
    (async () => {
      try {
        const lenisUrl =
          document.querySelector('script[data-lenis-src]')?.getAttribute('data-lenis-src') ||
          '/vendor/lenis.mjs';
        const mod = await import(lenisUrl);
        const Lenis = mod.default;
        // Native autoRaf resets Lenis's internal frame clock on wake (fixing post-idle wheel jumps) and parks _rafId=null when idle.
        lenis = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.92,
          autoRaf: true,
          anchors: false,
        });
        window.__STUDIO_LENIS__ = lenis;
        window.removeEventListener('scroll', onNativeScroll);
        lenis.on('scroll', syncScrollDeduplicated);
      } catch {
        // Keep single native scroll listener fallback
      }
    })();
  }

  const revealNodes = Array.from(document.querySelectorAll('.will-reveal'));
  const settleAll = () => revealNodes.forEach((el) => el.classList.add('is-revealed'));

  window.addEventListener('studio:motion-change', (e) => {
    const nextReduced =
      Boolean(e?.detail?.reduced) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (nextReduced) {
      root.classList.remove('motion-ready');
      root.classList.add('intro-settled');
      settleAll();
      if (lenis && typeof lenis.stop === 'function') {
        try {
          lenis.stop();
        } catch {}
      }
    } else {
      root.classList.add('motion-ready');
      if (lenis && typeof lenis.start === 'function') {
        try {
          lenis.start();
        } catch {}
      }
    }
  });

  if (!reduced && 'IntersectionObserver' in window && revealNodes.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
    );
    revealNodes.forEach((el) => io.observe(el));
    window.addEventListener('hashchange', settleAll, { passive: true });
  } else {
    settleAll();
  }
}

initMotion();
