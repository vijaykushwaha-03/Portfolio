(() => {
  const sound = document.getElementById('sound-toggle');
  const preference = 'vk-interface-sounds';
  const player = new Audio();
  player.preload = 'none';
  player.volume = 0.28;
  let enabled = true;
  function setSound(on) {
    enabled = on;
    sound.setAttribute('aria-pressed', String(on));
    sound.title = on ? 'Mute interface sounds' : 'Enable interface sounds';
    if (!on) player.pause();
  }
  try { setSound(localStorage.getItem(preference) !== 'off'); } catch { setSound(true); }
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) setSound(event.newValue !== 'off');
  });

  let stage;
  let fx;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function feedback(control, cue) {
    if (enabled) {
      const src = new URL('vendor/aura-clash/sounds/' + cue + '.mp3', document.baseURI).href;
      if (player.src !== src) player.src = src;
      else player.currentTime = 0;
      player.play().catch(() => {});
    }
    if (document.hidden || reducedMotion.matches || !window.AuraClashVfx) return;
    const box = control.getBoundingClientRect();
    if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'aura-fx-stage';
      stage.setAttribute('aria-hidden', 'true');
      document.body.append(stage);
      fx = new window.AuraClashVfx(stage);
    }
    if (!fx.ctx) return;
    const width = Math.min(box.width + 24, 208);
    stage.style.width = width + 'px';
    stage.style.left = Math.max(0, Math.min(innerWidth - width, box.left + (box.width - width) / 2)) + 'px';
    stage.style.top = (box.top + box.height / 2 - 32) + 'px';
    fx.dark = document.documentElement.dataset.theme === 'blueprint';
    fx.clear();
    const accent = getComputedStyle(control).getPropertyValue('--signal').trim() || '#ffbe62';
    fx.glint(width * 0.78, 28, {r: 15, dur: 260, color:accent});
    if (cue === 'lv1-ignite' || control.matches('[role=tab]')) {
      fx.slash(5, 52, width - 5, 12, {width: 11, bend: -9, dur: 330, midColor:accent});
    } else if (control.matches('.wb-node, [data-copy]')) {
      fx.ring(width / 2, 32, {r0:5, r1:29, dur:340, width:4, color:accent});
      fx.sparks(width / 2, 32, {n:8, size:3, speed:110, dur:300});
    } else {
      fx.sparks(width * 0.78, 28, {n: 5, size: 2, speed: 72, dur: 240});
    }
  }
  sound.addEventListener('click', () => {
    setSound(!enabled);
    try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch {}
    feedback(sound, 'toggle-lock');
  });
  const tabs = document.getElementById('wb-system-tabs');
  const options = Array.from(tabs.querySelectorAll('[role=tab]'));
  tabs.addEventListener('click', event => {
    const selected = event.target.closest('[role=tab]');
    if (!selected || selected.getAttribute('aria-selected') === 'true') return;
    for (const tab of options) {
      tab.setAttribute('aria-selected', String(tab === selected));
      tab.tabIndex = tab === selected ? 0 : -1;
    }
    document.getElementById('wb-panel').setAttribute('aria-labelledby', selected.id);
    tabs.dispatchEvent(new CustomEvent('change', {detail: {value: selected.dataset.value}}));
    feedback(selected, 'flash-step');
  });
  tabs.addEventListener('keydown', event => {
    const index = options.indexOf(event.target);
    if (index < 0) return;
    const next = {Home: 0, End: options.length - 1, ArrowRight: (index + 1) % options.length,
      ArrowLeft: (index + options.length - 1) % options.length}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    options[next].focus();
    options[next].click();
  });
  document.addEventListener('click', event => {
    const control = event.target.closest('.aura-action, .lab-entry, .masthead__resume, #wb-trace-btn, #theme-toggle, .filter-btn, .wb-node, .d-tab, .lens-btn');
    if (!control) return;
    const cue = control.id === 'theme-toggle'
      ? (document.documentElement.dataset.theme === 'blueprint' ? 'toggle-off' : 'toggle-lock')
      : (control.matches('.filter-btn, .d-tab, .lens-btn, .wb-node') ? 'flash-step' : 'lv1-ignite');
    feedback(control, cue);
  }, true);
  document.addEventListener('aura-copy', event => feedback(event.target, 'parry-clang'));
})();
