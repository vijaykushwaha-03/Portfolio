(() => {
  const groups = Array.from(document.querySelectorAll('[data-plate-group]'));
  for (const group of groups) {
    const tabs = Array.from(group.querySelectorAll('[data-plate-tab]'));
    const panels = Array.from(group.querySelectorAll('[data-plate-panel]'));
    const captions = Array.from(group.querySelectorAll('[data-plate-caption]'));
    if (!tabs.length || !panels.length) continue;

    const activate = (targetKey, focusTab) => {
      for (const tab of tabs) {
        const active = tab.getAttribute('data-plate-tab') === targetKey;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
        if (active && focusTab) tab.focus();
      }
      for (const panel of panels) {
        panel.hidden = panel.getAttribute('data-plate-panel') !== targetKey;
      }
      for (const caption of captions) {
        caption.hidden = caption.getAttribute('data-plate-caption') !== targetKey;
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-plate-tab');
        if (key) activate(key, false);
      });

      tab.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const key = tabs[nextIdx].getAttribute('data-plate-tab');
          if (key) activate(key, true);
        }
      });
    });
  }
})();
