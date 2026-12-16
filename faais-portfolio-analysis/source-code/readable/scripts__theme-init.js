(function () {
  var THEME_KEY = 'fk_theme';
  var MOTION_KEY = 'fk_motion';
  var SOUND_KEY = 'fk_kb_sound';
  var INTRO_SESSION_KEY = 'fk_intro_seen';
  var root = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var activeTransition = null;
  var pendingTheme = null;
  var oceanRafId = null;
  var oceanMapUrl = null;
  var oceanNeutralUrl = null;
  var activeCurtain = null;
  var activeWave = null;
  var wavePreloadState = null;
  var warmedProbes = Object.create(null);

  // Authoritative shared Web Audio synthesizer (browser autoplay compliant, survives WebGL dispose)
  var audioCtx = null;
  var audioNoiseBuf = null;
  var audioResumeInFlight = null;
  var audioStats = {
    contextCount: 0,
    playCount: 0,
    skippedUnauthorizedCount: 0,
  };

  function getAudioCtor() {
    try {
      return window.AudioContext || window['webkitAudioContext'] || null;
    } catch (_) {
      return null;
    }
  }

  function ensureAudioNodesFromGesture() {
    var Ctor = getAudioCtor();
    if (!Ctor) return null;
    if (!audioCtx || audioCtx.state === 'closed') {
      try {
        audioCtx = new Ctor();
        audioStats.contextCount += 1;
        var len = Math.floor(audioCtx.sampleRate * 0.018);
        var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        var ch = buf.getChannelData(0);
        for (var i = 0; i < len; i++) {
          var decay = Math.exp(-i / (audioCtx.sampleRate * 0.0032));
          ch[i] = (Math.random() * 2 - 1) * decay;
        }
        audioNoiseBuf = buf;
      } catch (_) {
        audioCtx = null;
        return null;
      }
    }
    return audioCtx;
  }

  function unlockAudioFromGesture(ev, forceForOptIn) {
    if (ev && ev.isTrusted === false) return false;
    if (!forceForOptIn && !isSoundEnabled()) return false;
    var ctx = ensureAudioNodesFromGesture();
    if (!ctx) return false;
    if ((ctx.state === 'suspended' || ctx.state === 'interrupted') && !audioResumeInFlight) {
      try {
        audioResumeInFlight = Promise.resolve(ctx.resume())
          .catch(function () {})
          .finally(function () {
            audioResumeInFlight = null;
          });
      } catch (_) {
        audioResumeInFlight = null;
      }
    }
    return ctx.state === 'running';
  }

  function suspendAudioIfDisabled() {
    if (audioCtx && audioCtx.state === 'running' && typeof audioCtx.suspend === 'function') {
      try {
        Promise.resolve(audioCtx.suspend()).catch(function () {});
      } catch (_) {}
    }
  }

  function playKeySound(isEnter) {
    if (!isSoundEnabled()) return false;
    if (typeof document !== 'undefined' && document.hidden) return false;
    if (!audioCtx || audioCtx.state !== 'running') {
      audioStats.skippedUnauthorizedCount += 1;
      return false;
    }
    try {
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'triangle';
      var fStart = isEnter ? 175 : 225 + (Math.random() - 0.5) * 28;
      var fEnd = isEnter ? 68 : 92;
      osc.frequency.setValueAtTime(fStart, now);
      osc.frequency.exponentialRampToValueAtTime(fEnd, now + (isEnter ? 0.048 : 0.032));
      gain.gain.setValueAtTime(isEnter ? 0.14 : 0.095, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isEnter ? 0.055 : 0.038));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.06);

      if (audioNoiseBuf) {
        var src = audioCtx.createBufferSource();
        src.buffer = audioNoiseBuf;
        var bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(isEnter ? 1450 : 2100 + (Math.random() - 0.5) * 300, now);
        bp.Q.setValueAtTime(1.8, now);
        var ng = audioCtx.createGain();
        ng.gain.setValueAtTime(isEnter ? 0.11 : 0.075, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(audioCtx.destination);
        src.start(now);
      }
      audioStats.playCount += 1;
      return true;
    } catch (_) {
      return false;
    }
  }

  function buildOceanSwellDataUrl() {
    if (oceanMapUrl) return oceanMapUrl;
    try {
      var size = 256;
      var canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext('2d');
      if (!ctx) return null;
      var img = ctx.createImageData(size, size);
      var data = img.data;
      var rho0 = 0.28;
      for (var y = 0; y < size; y++) {
        var dy = (y + 0.5) / size - 0.5;
        for (var x = 0; x < size; x++) {
          var dx = (x + 0.5) / size - 0.5;
          var dist = Math.hypot(dx, dy);
          var theta = Math.atan2(dy, dx);
          // Concentric organic ocean swell centered at rho0 = 0.28 (crest + trough + trailing ripple)
          var s = dist - rho0 + 0.011 * Math.sin(theta * 5 + 0.35) + 0.006 * Math.cos(theta * 9 - 0.5);
          var absS = Math.abs(s);
          var rVal = 128;
          var gVal = 128;
          var aVal = 0;
          if (absS < 0.16 && dist > 1e-4) {
            var crest = Math.exp(-(s * s) / 0.0018);
            var trough = -0.6 * Math.exp(-((s + 0.048) * (s + 0.048)) / 0.0024);
            var ripple = 0.28 * Math.exp(-((s + 0.098) * (s + 0.098)) / 0.003);
            var disp = crest + trough + ripple;
            var env = 0.5 + 0.5 * Math.cos((absS / 0.16) * Math.PI);
            var nx = dx / dist;
            var ny = dy / dist;
            var vecX = nx * 0.88 - ny * 0.47;
            var vecY = ny * 0.88 + nx * 0.47;
            rVal = Math.max(0, Math.min(255, Math.round(128 + disp * env * vecX * 124)));
            gVal = Math.max(0, Math.min(255, Math.round(128 + disp * env * vecY * 124)));
            aVal = Math.max(0, Math.min(255, Math.round(env * 255)));
          }
          var idx = (y * size + x) * 4;
          data[idx] = rVal;
          data[idx + 1] = gVal;
          data[idx + 2] = 128;
          data[idx + 3] = aVal;
        }
      }
      ctx.putImageData(img, 0, 0);
      oceanMapUrl = canvas.toDataURL('image/png');
      if (!oceanNeutralUrl) {
        var nc = document.createElement('canvas');
        nc.width = 2;
        nc.height = 2;
        var nctx = nc.getContext('2d');
        if (nctx) {
          var nImg = nctx.createImageData(2, 2);
          for (var ni = 0; ni < nImg.data.length; ni += 4) {
            nImg.data[ni] = 128;
            nImg.data[ni + 1] = 128;
            nImg.data[ni + 2] = 128;
            nImg.data[ni + 3] = 255;
          }
          nctx.putImageData(nImg, 0, 0);
          oceanNeutralUrl = nc.toDataURL('image/png');
        }
      }
      return oceanMapUrl;
    } catch (_) {
      return null;
    }
  }

  function cruiseWaveEase(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    // C1 constant-cruise velocity profile (w = 0.16 ramp, 1.19x steady middle sweep) -> no post-50% whip
    var w = 0.16;
    var v = 1 / (1 - w);
    if (u < w) return (v / (2 * w)) * u * u;
    if (u <= 1 - w) return v * w * 0.5 + v * (u - w);
    var t = 1 - u;
    return 1 - (v / (2 * w)) * t * t;
  }

  function computeWaveEdgePoints(ox, oy, vw, vh, radiusPx, p) {
    var samples = 56;
    var fadeR = Math.min(1, radiusPx / 95);
    var envP = Math.sin(Math.min(1, Math.max(0, p) * 1.04) * Math.PI);
    var ampPx = Math.min(vw, vh) * 0.036 * envP * fadeR;
    var pts = [];
    for (var i = 0; i < samples; i++) {
      var a = (i / samples) * Math.PI * 2;
      var wobble =
        Math.sin(a * 5 + p * 4.4) * 0.58 +
        Math.cos(a * 8 - p * 3.1 + 0.6) * 0.28 +
        Math.sin(a * 13 + p * 5.8) * 0.14;
      var r = Math.max(0.5, radiusPx + ampPx * wobble);
      var xp = (((ox + Math.cos(a) * r) / vw) * 100).toFixed(2) + '%';
      var yp = (((oy + Math.sin(a) * r) / vh) * 100).toFixed(2) + '%';
      pts.push(xp + ' ' + yp);
    }
    return pts;
  }

  function makeOrganicWaveKeyframes(originX, originY, vw, vh) {
    var ox = typeof originX === 'number' ? originX : vw * 0.84;
    var oy = typeof originY === 'number' ? originY : 40;
    var maxR =
      Math.max(
        Math.hypot(ox, oy),
        Math.hypot(vw - ox, oy),
        Math.hypot(ox, vh - oy),
        Math.hypot(vw - ox, vh - oy),
      ) * 1.08;
    var frames = [];
    var steps = 24;
    for (var i = 0; i <= steps; i++) {
      var p = cruiseWaveEase(i / steps);
      var pts = computeWaveEdgePoints(ox, oy, vw, vh, p * maxR, p);
      frames.push({ clipPath: 'polygon(' + pts.join(', ') + ')' });
    }
    return frames;
  }

  function makeCurtainRetreatClip(cx, cy, vw, curtainH, vh, radiusPx, p) {
    if (radiusPx <= 0.5) return 'none';
    var samples = 64;
    var fadeR = Math.min(1, radiusPx / 95);
    var envP = Math.sin(Math.min(1, Math.max(0, p) * 1.04) * Math.PI);
    var ampPx = Math.min(vw, vh) * 0.036 * envP * fadeR;
    var pts = [];
    for (var i = 0; i < samples; i++) {
      var a = (i / samples) * Math.PI * 2;
      var wobble =
        Math.sin(a * 5 + p * 4.4) * 0.58 +
        Math.cos(a * 8 - p * 3.1 + 0.6) * 0.28 +
        Math.sin(a * 13 + p * 5.8) * 0.14;
      var r = Math.max(0.5, radiusPx + ampPx * wobble);
      var px = (cx + Math.cos(a) * r).toFixed(1);
      var py = (cy + Math.sin(a) * r).toFixed(1);
      pts.push(px + ' ' + py);
    }
    var outer = 'M -120 -120 H ' + Math.round(vw + 120) + ' V ' + Math.round(curtainH + 120) + ' H -120 Z';
    return 'path(evenodd, "' + outer + ' M ' + pts.join(' L ') + ' Z")';
  }

  function stripIdsRecursive(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.hasAttribute && node.hasAttribute('id')) node.removeAttribute('id');
    var all = node.querySelectorAll ? node.querySelectorAll('[id]') : [];
    for (var i = 0; i < all.length; i++) {
      all[i].removeAttribute('id');
    }
  }

  function collectImgDecodeTasks(srcRoot, dstRoot, vh, tasks) {
    if (!srcRoot || !dstRoot) return;
    var srcImgs = srcRoot.querySelectorAll('img');
    var dstImgs = dstRoot.querySelectorAll('img');
    for (var i = 0; i < Math.min(srcImgs.length, dstImgs.length); i++) {
      var sImg = srcImgs[i];
      var dImg = dstImgs[i];
      if (sImg.closest && sImg.closest('[hidden]')) continue;
      var rect = sImg.getBoundingClientRect ? sImg.getBoundingClientRect() : null;
      var near = rect && rect.width > 0 && rect.height > 0 && rect.bottom > -450 && rect.top < vh + 550;
      if (!near) continue;
      if (sImg.getAttribute('loading') === 'lazy') {
        sImg.setAttribute('loading', 'eager');
      }
      dImg.setAttribute('loading', 'eager');
      dImg.setAttribute('decoding', 'sync');
      var syncAndDecode = (function (srcNode, dstNode) {
        return function () {
          var url = srcNode.currentSrc || srcNode.getAttribute('src') || '';
          if (url && dstNode.getAttribute('src') !== url) {
            dstNode.setAttribute('src', url);
          }
          if (typeof dstNode.decode === 'function') {
            return dstNode.decode().catch(function () {});
          }
          if (dstNode.complete) return Promise.resolve();
          return new Promise(function (resolve) {
            dstNode.onload = resolve;
            dstNode.onerror = resolve;
          });
        };
      })(sImg, dImg);
      if (sImg.complete && sImg.naturalWidth > 0) {
        tasks.push(syncAndDecode());
      } else if (typeof sImg.decode === 'function') {
        tasks.push(
          sImg
            .decode()
            .catch(function () {})
            .then(syncAndDecode),
        );
      } else {
        tasks.push(syncAndDecode());
      }
    }
  }

  function freezeClonedArtworks(curtain, scopeMain) {
    try {
      var srcPics = (scopeMain || document).querySelectorAll('picture[data-theme-art]');
      var dstPics = curtain.querySelectorAll('picture[data-theme-art]');
      for (var i = 0; i < Math.min(srcPics.length, dstPics.length); i++) {
        var srcImg = srcPics[i].querySelector('img');
        var dstPic = dstPics[i];
        dstPic.removeAttribute('data-theme-art');
        var dstImg = dstPic.querySelector('img');
        var sources = dstPic.querySelectorAll('source');
        for (var s = 0; s < sources.length; s++) {
          sources[s].parentNode.removeChild(sources[s]);
        }
        if (srcImg && dstImg) {
          var rendered = srcImg.currentSrc || srcImg.getAttribute('src') || '';
          if (rendered && dstImg.getAttribute('src') !== rendered) {
            dstImg.setAttribute('src', rendered);
          }
          dstImg.setAttribute('loading', 'eager');
          dstImg.setAttribute('decoding', 'sync');
        }
      }
    } catch (_) {}
  }

  function collectStickyPairs(srcRoot, dstRoot) {
    var pairs = [];
    if (!srcRoot || !dstRoot || typeof window.getComputedStyle !== 'function') return pairs;
    var stickySel = '.resume-rail, .case-rail, .composer-region, aside';
    var srcList = srcRoot.querySelectorAll(stickySel);
    var dstList = dstRoot.querySelectorAll(stickySel);
    for (var i = 0; i < Math.min(srcList.length, dstList.length); i++) {
      var srcEl = srcList[i];
      var dstEl = dstList[i];
      try {
        if (window.getComputedStyle(srcEl).position === 'sticky') {
          dstEl.style.position = 'relative';
          dstEl.style.top = 'auto';
          dstEl.style.bottom = 'auto';
          dstEl.style.willChange = 'transform';
          dstEl.style.zIndex = '2';
          pairs.push({
            srcEl: srcEl,
            dstEl: dstEl,
            restTopInMain: 0,
            restLeftInMain: 0,
          });
        }
      } catch (_) {}
    }
    return pairs;
  }

  function measureCurtainStickyRefs(curtain) {
    var refs = curtain && curtain.__fkRefs;
    if (!refs || !refs.stickyRefs || !refs.stickyRefs.length || !refs.mainClone) return;
    for (var i = 0; i < refs.stickyRefs.length; i++) {
      refs.stickyRefs[i].dstEl.style.transform = 'none';
    }
    var mainRect = refs.mainClone.getBoundingClientRect();
    for (var j = 0; j < refs.stickyRefs.length; j++) {
      var item = refs.stickyRefs[j];
      var dRect = item.dstEl.getBoundingClientRect();
      item.restTopInMain = dRect.top - mainRect.top;
      item.restLeftInMain = dRect.left - mainRect.left;
    }
  }

  function createOldThemeCurtain(baseTheme) {
    try {
      var header = document.getElementById('site-header');
      var mainEl = document.getElementById('main-content');
      var footerEl = document.querySelector('footer.closing-band');
      if (!mainEl) return null;

      if (window.__KB_CTRL__ && typeof window.__KB_CTRL__.renderFrameSync === 'function') {
        window.__KB_CTRL__.renderFrameSync();
      }

      var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight || 900;
      var initScrollY = window.scrollY || window.pageYOffset || 0;
      var initScrollX = window.scrollX || window.pageXOffset || 0;
      var curtain = document.createElement('div');
      curtain.id = 'fk-swell-curtain';
      curtain.setAttribute('data-theme', baseTheme);
      curtain.setAttribute('aria-hidden', 'true');

      var srcCanvases = mainEl.querySelectorAll('canvas');
      var mainRect = mainEl.getBoundingClientRect();
      var mainDocTop = mainRect.top + initScrollY;
      var mainDocLeft = mainRect.left + initScrollX;
      var mainClone = mainEl.cloneNode(true);
      var dstCanvases = mainClone.querySelectorAll('canvas');
      for (var c = 0; c < Math.min(srcCanvases.length, dstCanvases.length); c++) {
        var sc = srcCanvases[c];
        var dc = dstCanvases[c];
        if (sc.width > 0 && sc.height > 0) {
          dc.width = sc.width;
          dc.height = sc.height;
          try {
            var dctx = dc.getContext('2d');
            if (dctx) dctx.drawImage(sc, 0, 0);
          } catch (_) {}
        }
      }
      var stickyRefs = collectStickyPairs(mainEl, mainClone);
      stripIdsRecursive(mainClone);
      var srcThread = mainEl.querySelector('.chat-thread');
      var srcThreadScrollTop = srcThread ? srcThread.scrollTop : 0;
      mainClone.style.position = 'absolute';
      mainClone.style.top = '0px';
      mainClone.style.left = '0';
      mainClone.style.width = '100%';
      mainClone.style.willChange = 'transform';
      mainClone.style.transform = 'translate3d(0, ' + Math.round(mainDocTop - initScrollY) + 'px, 0)';
      curtain.appendChild(mainClone);

      var fClone = null;
      var fDocTop = 0;
      if (footerEl) {
        var fRect = footerEl.getBoundingClientRect();
        fDocTop = fRect.top + initScrollY;
        fClone = footerEl.cloneNode(true);
        stripIdsRecursive(fClone);
        fClone.style.position = 'absolute';
        fClone.style.top = '0px';
        fClone.style.left = '0';
        fClone.style.width = '100%';
        fClone.style.willChange = 'transform';
        fClone.style.transform = 'translate3d(0, ' + Math.round(fDocTop - initScrollY) + 'px, 0)';
        curtain.appendChild(fClone);
      }

      var hClone = null;
      if (header) {
        var hRect = header.getBoundingClientRect();
        var hHidden = header.classList.contains('is-nav-hidden');
        hClone = header.cloneNode(true);
        stripIdsRecursive(hClone);
        hClone.style.position = 'absolute';
        hClone.style.top = Math.round(hRect.top) + 'px';
        hClone.style.left = '0';
        hClone.style.width = '100%';
        hClone.style.zIndex = '20';
        if (hHidden) {
          hClone.style.opacity = '0';
        }
        curtain.appendChild(hClone);
      }

      freezeClonedArtworks(curtain, mainEl);
      var decodeTasks = [];
      collectImgDecodeTasks(mainEl, mainClone, vh, decodeTasks);
      if (footerEl && fClone) collectImgDecodeTasks(footerEl, fClone, vh, decodeTasks);
      if (header && hClone) collectImgDecodeTasks(header, hClone, vh, decodeTasks);

      curtain.__fkRefs = {
        mainClone: mainClone,
        mainDocTop: mainDocTop,
        mainDocLeft: mainDocLeft,
        srcThreadScrollTop: srcThreadScrollTop,
        stickyRefs: stickyRefs,
        fClone: fClone,
        fDocTop: fDocTop,
        hClone: hClone,
        headerEl: header,
      };
      curtain.__fkDecodePromise = decodeTasks.length ? Promise.all(decodeTasks) : Promise.resolve();
      return curtain;
    } catch (_) {
      return null;
    }
  }

  function stopOceanSwellAnim() {
    if (oceanRafId !== null) {
      cancelAnimationFrame(oceanRafId);
      oceanRafId = null;
    }
    if (activeWave && activeWave.onScroll) {
      window.removeEventListener('scroll', activeWave.onScroll);
      window.removeEventListener('resize', activeWave.onScroll);
    }
    activeWave = null;
    if (activeCurtain && activeCurtain.parentNode) {
      activeCurtain.parentNode.removeChild(activeCurtain);
    }
    activeCurtain = null;
    var stale = document.getElementById('fk-swell-curtain');
    if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
    if (document.body) {
      document.body.style.filter = '';
    }
    var dispEl = document.getElementById('fk-ocean-disp');
    if (dispEl) dispEl.setAttribute('scale', '0');
  }

  function getSafeStorage(kind) {
    try {
      return kind === 'session' ? window.sessionStorage : window.localStorage;
    } catch (_) {
      return null;
    }
  }

  function readStorage(kind, key) {
    try {
      var store = typeof kind === 'string' ? getSafeStorage(kind) : kind;
      return store ? store.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function writeStorage(kind, key, val) {
    try {
      var store = typeof kind === 'string' ? getSafeStorage(kind) : kind;
      if (store) store.setItem(key, val);
    } catch (_) {}
  }

  function resolveInitialTheme() {
    var stored = readStorage('local', THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function isMotionReduced() {
    var stored = readStorage('local', MOTION_KEY);
    if (stored === 'reduced') return true;
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function applyMotionPref(reduced, persist) {
    var state = reduced ? 'reduced' : 'full';
    root.dataset.motion = state;
    if (persist) {
      writeStorage('local', MOTION_KEY, state);
    }
    var btns = document.querySelectorAll('[data-motion-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      btn.setAttribute('aria-pressed', reduced ? 'true' : 'false');
      var valEl = btn.querySelector('[data-motion-val]');
      if (valEl) {
        valEl.textContent = reduced ? 'Off' : 'On';
      } else {
        btn.textContent = reduced ? 'Decorative motion: Off' : 'Decorative motion: On';
      }
    }
    try {
      window.dispatchEvent(new CustomEvent('studio:motion-change', { detail: { reduced: reduced } }));
    } catch (_) {}
    if (reduced && (activeWave || wavePreloadState)) {
      wavePreloadState = null;
      stopOceanSwellAnim();
      if (pendingTheme) {
        var target = pendingTheme;
        pendingTheme = null;
        applyTheme(target, true);
      }
      root.classList.remove('is-theme-waving');
    }
  }

  function isSoundEnabled() {
    return readStorage('local', SOUND_KEY) === 'on';
  }

  function applySoundPref(on, persist) {
    var enabled = Boolean(on);
    root.dataset.kbSound = enabled ? 'on' : 'off';
    if (persist) {
      writeStorage('local', SOUND_KEY, enabled ? 'on' : 'off');
    }
    var btns = document.querySelectorAll('[data-sound-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      var valEl = btn.querySelector('[data-sound-val]');
      var labelEl = btn.querySelector('[data-sound-label]');
      if (valEl) {
        valEl.textContent = enabled ? 'On' : 'Off';
      } else if (labelEl) {
        labelEl.textContent = enabled ? 'Click sound: On' : 'Click sound: Off';
      } else {
        btn.setAttribute('aria-label', enabled ? 'Mute keyboard click sound' : 'Enable keyboard click sound');
      }
    }
    if (!enabled) {
      suspendAudioIfDisabled();
    }
    try {
      window.dispatchEvent(new CustomEvent('studio:sound-change', { detail: { enabled: enabled } }));
    } catch (_) {}
  }

  function syncSinglePicture(pic, isDark) {
    var src = pic.getAttribute(isDark ? 'data-src-dark' : 'data-src-light');
    var srcset = pic.getAttribute(isDark ? 'data-srcset-dark' : 'data-srcset-light');
    var sourceEl = pic.querySelector('source[type="image/webp"]');
    var imgEl = pic.querySelector('img');
    if (imgEl && !pic.closest('#fk-swell-curtain')) {
      imgEl.setAttribute('loading', 'eager');
      imgEl.setAttribute('decoding', 'sync');
    }
    if (sourceEl && srcset && sourceEl.getAttribute('srcset') !== srcset) {
      sourceEl.setAttribute('srcset', srcset);
    }
    if (imgEl && src && imgEl.getAttribute('src') !== src) {
      imgEl.setAttribute('src', src);
    }
  }

  function syncThemeArtworks(theme, scope) {
    var isDark = theme === 'dark';
    var pictures = (scope || document).querySelectorAll('picture[data-theme-art]');
    for (var i = 0; i < pictures.length; i++) {
      if (!scope && pictures[i].closest && pictures[i].closest('#fk-swell-curtain')) continue;
      syncSinglePicture(pictures[i], isDark);
    }
  }

  function applyTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;
    root.style.colorScheme = next;
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#151714' : '#f4f2ec');
    }
    if (persist) {
      writeStorage('local', THEME_KEY, next);
    }

    syncThemeArtworks(next);

    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      btn.setAttribute('title', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute(
        'aria-label',
        next === 'dark' ? 'Switch to light color theme' : 'Switch to dark color theme',
      );
    }

    try {
      window.dispatchEvent(new CustomEvent('studio:theme-change', { detail: { theme: next } }));
    } catch (_) {}
  }

  function waitVisibleThemeImagesReady(maxWaitMs) {
    var imgs = document.querySelectorAll('picture[data-theme-art] img');
    var vh = window.innerHeight || 900;
    var pending = [];
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var rect = img.getBoundingClientRect ? img.getBoundingClientRect() : null;
      var nearViewport = rect && rect.width > 0 && rect.bottom > -200 && rect.top < vh + 300;
      if (nearViewport && typeof img.decode === 'function') {
        pending.push(img.decode().catch(function () {}));
      }
    }
    if (!pending.length) return Promise.resolve();
    return Promise.race([
      Promise.all(pending),
      new Promise(function (resolve) {
        window.setTimeout(resolve, maxWaitMs || 180);
      }),
    ]);
  }

  function preloadThemeArtworks(targetTheme, maxWaitMs) {
    try {
      var isDark = targetTheme === 'dark';
      var pics = document.querySelectorAll('picture[data-theme-art]');
      var vh = window.innerHeight || 900;
      var tasks = [];
      for (var i = 0; i < pics.length; i++) {
        var pic = pics[i];
        if (pic.closest && pic.closest('#fk-swell-curtain')) continue;
        var rect = pic.getBoundingClientRect ? pic.getBoundingClientRect() : null;
        var near = rect && rect.width > 0 && rect.height > 0 && rect.bottom > -450 && rect.top < vh + 550;
        if (!near) continue;
        var src = pic.getAttribute(isDark ? 'data-src-dark' : 'data-src-light');
        var srcset = pic.getAttribute(isDark ? 'data-srcset-dark' : 'data-srcset-light');
        var sourceEl = pic.querySelector('source[type="image/webp"]');
        var imgEl = pic.querySelector('img');
        var sizes =
          (sourceEl && sourceEl.getAttribute('sizes')) || (imgEl && imgEl.getAttribute('sizes')) || '';
        if (!src && !srcset) continue;
        var probeKey = targetTheme + '|' + sizes + '|' + (srcset || src || '');
        var probe = warmedProbes[probeKey];
        if (!probe) {
          probe = new Image();
          if (sizes) probe.sizes = sizes;
          if (srcset) probe.srcset = srcset;
          if (src) probe.src = src;
          warmedProbes[probeKey] = probe;
        }
        if (typeof probe.decode === 'function') {
          tasks.push(probe.decode().catch(function () {}));
        } else if (!probe.complete) {
          tasks.push(
            new Promise(function (resolve) {
              probe.onload = resolve;
              probe.onerror = resolve;
            }),
          );
        }
      }
      if (!tasks.length) return Promise.resolve();
      return Promise.race([
        Promise.all(tasks),
        new Promise(function (resolve) {
          window.setTimeout(resolve, maxWaitMs || 240);
        }),
      ]);
    } catch (_) {
      return Promise.resolve();
    }
  }

  function resolveWaveOrigin(originHint, vw, vh) {
    var clampX = function (x) {
      return Math.max(0, Math.min(vw, x));
    };
    var clampY = function (y) {
      return Math.max(0, Math.min(vh, y));
    };
    var ox = null;
    var oy = null;
    if (originHint && typeof originHint.x === 'number' && typeof originHint.y === 'number') {
      ox = clampX(originHint.x);
      oy = clampY(originHint.y);
    } else {
      var btnEl = null;
      if (originHint && originHint.nodeType === 1) {
        btnEl = originHint.closest ? originHint.closest('[data-theme-toggle]') || originHint : originHint;
      } else if (originHint && originHint.currentTarget && originHint.currentTarget.nodeType === 1) {
        btnEl = originHint.currentTarget;
      } else if (originHint && originHint.target && originHint.target.closest) {
        btnEl = originHint.target.closest('[data-theme-toggle]') || originHint.target;
      } else {
        var candidates = document.querySelectorAll('[data-theme-toggle]');
        for (var i = 0; i < candidates.length; i++) {
          var cand = candidates[i];
          if (cand.closest && cand.closest('#fk-swell-curtain')) continue;
          var cr = cand.getBoundingClientRect ? cand.getBoundingClientRect() : null;
          if (cr && cr.width > 0 && cr.height > 0) {
            btnEl = cand;
            break;
          }
        }
      }
      if (btnEl && btnEl.getBoundingClientRect) {
        var rect = btnEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom > -80 && rect.top < vh + 80) {
          ox = clampX(rect.left + rect.width * 0.5);
          oy = clampY(rect.top + rect.height * 0.5);
        }
      }
    }
    if (ox === null || oy === null) {
      ox = vw < 720 ? vw * 0.68 : vw * 0.86;
      oy = vw < 720 ? vh - 42 : 38;
    }
    var maxR =
      Math.max(
        Math.hypot(ox, oy),
        Math.hypot(vw - ox, oy),
        Math.hypot(ox, vh - oy),
        Math.hypot(vw - ox, vh - oy),
      ) * 1.08;
    return { ox: ox, oy: oy, maxR: maxR };
  }

  function syncActiveWaveLayout(wave) {
    if (!wave || !wave.curtain || !wave.filterEl || !wave.mapEl) return;
    var vw = document.documentElement.clientWidth || window.innerWidth || wave.vw || 1440;
    var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight || wave.vh || 900;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var scrollX = window.scrollX || window.pageXOffset || 0;
    var floorY = Math.floor(scrollY);
    var maxScrollableH = Math.max(floorY + vh, wave.docHeightBefore || floorY + vh);
    var curtainH = Math.min(vh + 64, Math.max(vh, Math.floor(maxScrollableH - floorY)));
    var hScale = curtainH > 0 ? vh / curtainH : 1;

    if (vw !== wave.vw || vh !== wave.vh) {
      wave.maxR =
        Math.max(
          Math.hypot(wave.ox, wave.oy),
          Math.hypot(vw - wave.ox, wave.oy),
          Math.hypot(wave.ox, vh - wave.oy),
          Math.hypot(vw - wave.ox, vh - wave.oy),
        ) * 1.08;
    }
    wave.vw = vw;
    wave.vh = vh;
    wave.scrollY = scrollY;
    wave.floorY = floorY;
    wave.curtainH = curtainH;
    wave.hScale = hScale;

    var layoutKey = vw + 'x' + Math.round(vh) + '@' + Math.round(scrollY);
    if (wave.lastLayoutKey !== layoutKey) {
      wave.lastLayoutKey = layoutKey;
      wave.filterEl.setAttribute('x', '-48');
      wave.filterEl.setAttribute('y', '-48');
      wave.filterEl.setAttribute('width', String(Math.ceil(vw + 96)));
      wave.filterEl.setAttribute('height', String(Math.ceil(curtainH + 96)));
      if (wave.neutralEl) {
        wave.neutralEl.setAttribute('x', '-48');
        wave.neutralEl.setAttribute('y', '-48');
        wave.neutralEl.setAttribute('width', String(Math.ceil(vw + 96)));
        wave.neutralEl.setAttribute('height', String(Math.ceil(curtainH + 96)));
      }

      wave.curtain.style.width = vw + 'px';
      wave.curtain.style.height = curtainH + 'px';
      wave.curtain.style.transform = 'translate3d(0, ' + floorY + 'px, 0)';

      var refs = wave.curtain.__fkRefs;
      if (refs) {
        var mainShiftY = Math.round(refs.mainDocTop - scrollY);
        var mainShiftX = Math.round((refs.mainDocLeft || 0) - scrollX);
        if (refs.mainClone) refs.mainClone.style.transform = 'translate3d(0, ' + mainShiftY + 'px, 0)';
        if (refs.fClone)
          refs.fClone.style.transform = 'translate3d(0, ' + Math.round(refs.fDocTop - scrollY) + 'px, 0)';
        if (!refs.stickyMeasured && refs.stickyRefs && refs.stickyRefs.length) {
          refs.stickyMeasured = true;
          measureCurtainStickyRefs(wave.curtain);
        }
        var stickyTargets = [];
        if (refs.stickyRefs && refs.stickyRefs.length) {
          for (var si = 0; si < refs.stickyRefs.length; si++) {
            var sr = refs.stickyRefs[si];
            var lr = sr.srcEl.getBoundingClientRect();
            stickyTargets.push({
              dstEl: sr.dstEl,
              tx: Math.round(lr.left - (mainShiftX + sr.restLeftInMain)),
              ty: Math.round(lr.top - (mainShiftY + sr.restTopInMain)),
            });
          }
        }
        var hr = refs.hClone && refs.headerEl ? refs.headerEl.getBoundingClientRect() : null;

        for (var sj = 0; sj < stickyTargets.length; sj++) {
          var st = stickyTargets[sj];
          st.dstEl.style.transform = 'translate3d(' + st.tx + 'px, ' + st.ty + 'px, 0)';
        }
        if (refs.hClone && refs.headerEl && hr) {
          refs.hClone.style.top = Math.round(hr.top + (scrollY - floorY)) + 'px';
          refs.hClone.style.opacity = refs.headerEl.classList.contains('is-nav-hidden') ? '0' : '1';
        }
      }
    }
  }

  function applyWaveVisuals(wave) {
    var p = wave.progress;
    var vw = wave.vw;
    var vh = wave.vh;
    var curtainH = wave.curtainH || vh;
    var cx = wave.ox;
    var cy = wave.oy + (wave.scrollY - (wave.floorY || 0));
    var curRadius = p * wave.maxR;
    wave.curtain.style.clipPath = makeCurtainRetreatClip(cx, cy, vw, curtainH, vh, curRadius, p);
    var effR = Math.max(40, curRadius);
    var mapSize = effR / 0.28;
    wave.mapEl.setAttribute('x', (cx - mapSize * 0.5).toFixed(1));
    wave.mapEl.setAttribute('y', (cy - mapSize * 0.5).toFixed(1));
    wave.mapEl.setAttribute('width', mapSize.toFixed(1));
    wave.mapEl.setAttribute('height', mapSize.toFixed(1));
    var maxDispScale = vw < 720 ? 18 : 34;
    var env = p < 0.14 ? p / 0.14 : p > 0.8 ? Math.max(0, (1 - p) / 0.2) : 1;
    var curScale = maxDispScale * Math.sin(env * Math.PI * 0.5);
    wave.dispEl.setAttribute('scale', curScale.toFixed(1));
  }

  function startWaveLoop(wave) {
    activeWave = wave;
    wave.onScroll = function () {
      if (activeWave !== wave) return;
      wave.docHeightBefore = Math.max(wave.docHeightBefore, document.documentElement.scrollHeight || 0);
      syncActiveWaveLayout(wave);
      applyWaveVisuals(wave);
    };
    window.addEventListener('scroll', wave.onScroll, { passive: true });
    window.addEventListener('resize', wave.onScroll, { passive: true });

    var tickSwell = function (now) {
      if (activeWave !== wave || activeCurtain !== wave.curtain) return;
      syncActiveWaveLayout(wave);
      var elapsed = Math.max(0, now - wave.segStartTs);
      var u = wave.segDurMs > 0 ? Math.min(1, elapsed / wave.segDurMs) : 1;
      var easeU = cruiseWaveEase(u);
      wave.progress = wave.segStartP + (wave.segTargetP - wave.segStartP) * easeU;
      applyWaveVisuals(wave);

      if (u < 1) {
        oceanRafId = requestAnimationFrame(tickSwell);
        return;
      }

      wave.progress = wave.segTargetP;
      var finalTheme = wave.targetTheme;
      var needsLiveSync = finalTheme !== wave.underTheme;
      if (needsLiveSync) {
        applyTheme(finalTheme, true);
        if (window.__KB_CTRL__ && typeof window.__KB_CTRL__.renderFrameSync === 'function') {
          window.__KB_CTRL__.renderFrameSync();
        }
        requestAnimationFrame(function () {
          stopOceanSwellAnim();
          pendingTheme = null;
          root.classList.remove('is-theme-waving');
        });
      } else {
        stopOceanSwellAnim();
        pendingTheme = null;
        root.classList.remove('is-theme-waving');
      }
    };
    oceanRafId = requestAnimationFrame(tickSwell);
  }

  function toggleThemeWithWave(originHint) {
    var baseTheme = pendingTheme || (root.dataset.theme === 'dark' ? 'dark' : 'light');
    var next = baseTheme === 'dark' ? 'light' : 'dark';
    var reduced = isMotionReduced();

    if (reduced) {
      wavePreloadState = null;
      if (activeTransition && typeof activeTransition.skipTransition === 'function') {
        try {
          activeTransition.skipTransition();
        } catch (_) {}
      }
      activeTransition = null;
      stopOceanSwellAnim();
      root.classList.remove('is-theme-waving');
      pendingTheme = null;
      applyTheme(next, true);
      return next;
    }

    // Interruption-safe F20: reverse the wave smoothly from current progress toward latest intent
    if (activeWave && activeCurtain) {
      activeWave.targetTheme = next;
      pendingTheme = next;
      writeStorage('local', THEME_KEY, next);
      var nextTargetP = next === activeWave.underTheme ? 1 : 0;
      activeWave.segStartP = activeWave.progress;
      activeWave.segTargetP = nextTargetP;
      activeWave.segStartTs = performance.now();
      activeWave.segDurMs = Math.max(
        380,
        Math.abs(nextTargetP - activeWave.progress) * activeWave.durationMs,
      );
      var toggleBtns = document.querySelectorAll('[data-theme-toggle]');
      for (var i = 0; i < toggleBtns.length; i++) {
        toggleBtns[i].setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      }
      return next;
    }

    if (wavePreloadState) {
      wavePreloadState.desiredTheme = next;
      wavePreloadState.originHint = originHint || wavePreloadState.originHint;
      pendingTheme = next;
      return next;
    }

    if (activeTransition) {
      if (typeof activeTransition.skipTransition === 'function') {
        try {
          activeTransition.skipTransition();
        } catch (_) {}
      }
      activeTransition = null;
      pendingTheme = null;
      stopOceanSwellAnim();
      root.classList.remove('is-theme-waving');
      applyTheme(next, true);
      return next;
    }

    pendingTheme = next;
    wavePreloadState = null;

    var preloadDonePromise = null;
    try {
      preloadDonePromise = preloadThemeArtworks(next, 220);
    } catch (_) {}

    try {
      var vw = document.documentElement.clientWidth || window.innerWidth || 1440;
      var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight || 900;
      var durationMs = vw < 720 ? 1240 : 1480;
      var origin = resolveWaveOrigin(originHint, vw, vh);
      var mapUrl = buildOceanSwellDataUrl();
      var filterEl = document.getElementById('fk-ocean-swell');
      var neutralEl = document.getElementById('fk-ocean-neutral');
      var mapEl = document.getElementById('fk-ocean-map');
      var dispEl = document.getElementById('fk-ocean-disp');
      var lightboxOpen =
        document.getElementById('media-lightbox') && !document.getElementById('media-lightbox').hidden;
      var docHeightBefore = document.documentElement ? document.documentElement.scrollHeight : vh;
      var curtain =
        !lightboxOpen && mapUrl && filterEl && mapEl && dispEl ? createOldThemeCurtain(baseTheme) : null;

      if (curtain && document.body) {
        if (neutralEl && oceanNeutralUrl) neutralEl.setAttribute('href', oceanNeutralUrl);
        mapEl.setAttribute('href', mapUrl);
        dispEl.setAttribute('scale', '0');

        var startSwellWithCurtain = function (targetUnderTheme, waveOrigin) {
          var wave = {
            curtain: curtain,
            curtainTheme: baseTheme,
            underTheme: targetUnderTheme,
            targetTheme: targetUnderTheme,
            ox: waveOrigin.ox,
            oy: waveOrigin.oy,
            maxR: waveOrigin.maxR,
            progress: 0,
            segStartP: 0,
            segTargetP: 1,
            segStartTs: performance.now(),
            segDurMs: durationMs,
            durationMs: durationMs,
            vw: vw,
            vh: vh,
            scrollY: window.scrollY || window.pageYOffset || 0,
            floorY: 0,
            curtainH: vh,
            docHeightBefore: docHeightBefore,
            hScale: 1,
            lastLayoutKey: '',
            filterEl: filterEl,
            neutralEl: neutralEl,
            mapEl: mapEl,
            dispEl: dispEl,
            onScroll: null,
          };

          curtain.style.position = 'absolute';
          curtain.style.top = '0px';
          curtain.style.left = '0';
          curtain.style.right = 'auto';
          curtain.style.bottom = 'auto';
          curtain.style.boxShadow = '0 0 0 48px var(--bg)';

          activeCurtain = curtain;
          document.body.appendChild(curtain);
          syncActiveWaveLayout(wave);
          applyWaveVisuals(wave);
          if (curtain.__fkRefs && curtain.__fkRefs.srcThreadScrollTop > 0) {
            var dstTh = curtain.querySelector('.chat-thread');
            if (dstTh) dstTh.scrollTop = curtain.__fkRefs.srcThreadScrollTop;
          }
          root.classList.add('is-theme-waving');
          applyTheme(targetUnderTheme, true);
          if (window.__KB_CTRL__ && typeof window.__KB_CTRL__.renderFrameSync === 'function') {
            window.__KB_CTRL__.renderFrameSync();
          }
          startWaveLoop(wave);
        };

        var decodeWaitList = [];
        if (curtain.__fkDecodePromise) decodeWaitList.push(curtain.__fkDecodePromise);
        if (preloadDonePromise) decodeWaitList.push(preloadDonePromise);

        if (decodeWaitList.length) {
          wavePreloadState = { desiredTheme: next, originHint: originHint };
          Promise.race([
            Promise.all(decodeWaitList),
            new Promise(function (resolve) {
              window.setTimeout(resolve, 220);
            }),
          ]).then(function () {
            if (!wavePreloadState || isMotionReduced()) {
              wavePreloadState = null;
              return;
            }
            var desired = wavePreloadState.desiredTheme;
            var latestOrigin = wavePreloadState.originHint
              ? resolveWaveOrigin(wavePreloadState.originHint, vw, vh)
              : origin;
            wavePreloadState = null;
            if (desired === baseTheme) {
              pendingTheme = null;
              applyTheme(desired, true);
              return;
            }
            startSwellWithCurtain(desired, latestOrigin);
          });
          return next;
        }

        startSwellWithCurtain(next, origin);
        return next;
      }

      if (typeof document.startViewTransition === 'function') {
        root.classList.add('is-theme-waving');
        var transition = document.startViewTransition(function () {
          applyTheme(next, true);
          return waitVisibleThemeImagesReady(80);
        });
        activeTransition = transition;
        transition.ready
          .then(function () {
            if (activeTransition !== transition) return;
            document.documentElement.animate(makeOrganicWaveKeyframes(origin.ox, origin.oy, vw, vh), {
              duration: durationMs,
              easing: 'linear',
              fill: 'forwards',
              pseudoElement: '::view-transition-new(root)',
            });
          })
          .catch(function () {});
        transition.finished
          .catch(function () {})
          .finally(function () {
            if (activeTransition === transition) {
              activeTransition = null;
              pendingTheme = null;
              stopOceanSwellAnim();
              root.classList.remove('is-theme-waving');
            }
          });
        return next;
      }
    } catch (_) {}

    activeTransition = null;
    pendingTheme = null;
    stopOceanSwellAnim();
    root.classList.remove('is-theme-waving');
    applyTheme(next, true);

    return next;
  }

  // Synchronous pre-paint initialization (prevents incorrect-theme flash & hero intro jump)
  var initialTheme = resolveInitialTheme();
  applyTheme(initialTheme, false);
  applyMotionPref(isMotionReduced(), false);
  applySoundPref(isSoundEnabled(), false);

  // When loading directly into dark mode, swap theme-aware artwork attributes as soon as HTML parses
  if (
    initialTheme === 'dark' &&
    document.readyState === 'loading' &&
    typeof MutationObserver === 'function'
  ) {
    try {
      var artObserver = new MutationObserver(function (mutations) {
        if (root.dataset.theme !== 'dark') return;
        for (var m = 0; m < mutations.length; m++) {
          var added = mutations[m].addedNodes;
          for (var n = 0; n < added.length; n++) {
            var node = added[n];
            if (!node || node.nodeType !== 1) continue;
            if (node.matches && node.matches('picture[data-theme-art]')) {
              syncSinglePicture(node, true);
            } else if (node.querySelectorAll) {
              var pics = node.querySelectorAll('picture[data-theme-art]');
              for (var p = 0; p < pics.length; p++) {
                syncSinglePicture(pics[p], true);
              }
            }
          }
        }
      });
      artObserver.observe(root, { childList: true, subtree: true });
      document.addEventListener(
        'DOMContentLoaded',
        function () {
          artObserver.disconnect();
        },
        { once: true },
      );
    } catch (_) {}
  }

  try {
    var isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';
    var hasHash = Boolean(window.location.hash && window.location.hash !== '#assistant');
    var forceReplay = String(window.location.search || '').indexOf('replay=intro') !== -1;
    var seenIntro = !forceReplay && readStorage('session', INTRO_SESSION_KEY) === '1';
    var navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : [];
    var navType = navEntries && navEntries[0] ? navEntries[0].type : 'navigate';
    var isBackForward = navType === 'back_forward';
    var hasExternalSubpageRef = false;
    if (document.referrer) {
      try {
        var refUrl = new URL(document.referrer);
        if (
          refUrl.origin === window.location.origin &&
          refUrl.pathname !== '/' &&
          refUrl.pathname !== '/index.html'
        ) {
          hasExternalSubpageRef = true;
        }
      } catch (_) {}
    }
    var vw = window.innerWidth || document.documentElement.clientWidth || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var isDesktopViewport = vw >= 960;
    var isMobileConstrained = !isDesktopViewport && (vh < 560 || (vw > vh && vh <= 620));
    var chatActiveInitially = false;
    var supportsWebGL2 = Boolean(window.WebGL2RenderingContext);
    var playIntro =
      isHome &&
      !isMobileConstrained &&
      !chatActiveInitially &&
      (!hasHash || forceReplay) &&
      !seenIntro &&
      !isBackForward &&
      (!hasExternalSubpageRef || forceReplay) &&
      !isMotionReduced() &&
      supportsWebGL2;
    root.dataset.introMode = playIntro ? 'pending' : 'settled';
    if (!playIntro) {
      root.classList.add('intro-settled');
    }

    if (forceReplay && window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, '', '/');
      } catch (_) {}
    }

    // Unconditional bounded safety valve only if hero module never claimed ownership
    window.setTimeout(function () {
      if (root.dataset.introOwner) return;
      if (root.dataset.introMode === 'pending') {
        root.dataset.introMode = 'settled';
        root.classList.add('intro-settled');
      }
      var stage = document.getElementById('kb-stage');
      if (stage && stage.getAttribute('data-kb-state') === 'initializing') {
        stage.setAttribute('data-kb-state', 'fallback');
        stage.setAttribute('data-render-mode', 'image');
      }
    }, 5200);
  } catch (_) {
    root.dataset.introMode = 'settled';
    root.classList.add('intro-settled');
  }

  window.__STUDIO_THEME__ = {
    get: function () {
      return root.dataset.theme === 'dark' ? 'dark' : 'light';
    },
    set: function (theme, persist) {
      applyTheme(theme, persist !== false);
    },
    toggle: toggleThemeWithWave,
  };

  window.__STUDIO_MOTION__ = {
    isReduced: isMotionReduced,
    setReduced: function (reduced) {
      applyMotionPref(Boolean(reduced), true);
    },
    toggle: function () {
      var next = !isMotionReduced();
      applyMotionPref(next, true);
      return next;
    },
  };

  window.__STUDIO_SOUND__ = {
    isEnabled: isSoundEnabled,
    setEnabled: function (on) {
      applySoundPref(Boolean(on), true);
    },
    toggle: function () {
      var next = !isSoundEnabled();
      applySoundPref(next, true);
      return next;
    },
  };

  window.__STUDIO_AUDIO__ = {
    isEnabled: isSoundEnabled,
    isAuthorized: function () {
      return Boolean(audioCtx && audioCtx.state === 'running');
    },
    unlockFromGesture: function (ev) {
      return unlockAudioFromGesture(ev, false);
    },
    playKey: playKeySound,
    suspendIfDisabled: suspendAudioIfDisabled,
    getDiagnostics: function () {
      return {
        enabled: isSoundEnabled(),
        hasContext: Boolean(audioCtx),
        state: audioCtx ? audioCtx.state : 'uninitialized',
        authorized: Boolean(audioCtx && audioCtx.state === 'running'),
        contextCount: audioStats.contextCount,
        playCount: audioStats.playCount,
        skippedUnauthorizedCount: audioStats.skippedUnauthorizedCount,
      };
    },
  };

  function setSettingsOpen(open) {
    var btn = document.getElementById('nav-settings-btn');
    var pop = document.getElementById('nav-settings-popover');
    if (!btn || !pop) return;
    var next = Boolean(open);
    pop.hidden = !next;
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (next) {
      var firstItem = pop.querySelector('button, a');
      if (firstItem && firstItem.focus) {
        try {
          firstItem.focus({ preventScroll: true });
        } catch (_) {}
      }
    }
  }

  function warmOceanWaveAssets() {
    if (isMotionReduced()) return;
    buildOceanSwellDataUrl();
  }

  function warmOppositeThemeArtOnIntent() {
    if (isMotionReduced()) return;
    var otherTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    preloadThemeArtworks(otherTheme, 400);
  }

  function wireUi() {
    root.classList.add('theme-ready');
    applyTheme(root.dataset.theme || initialTheme, false);
    applyMotionPref(isMotionReduced(), false);
    applySoundPref(isSoundEnabled(), false);

    // Pre-warm ocean wave displacement map (zero network cost) on idle; warm opposite-theme artwork on toggle intent
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(warmOceanWaveAssets, { timeout: 1400 });
    } else {
      window.setTimeout(warmOceanWaveAssets, 900);
    }

    var toggleEl = document.querySelector('[data-theme-toggle]');
    if (toggleEl) {
      toggleEl.addEventListener('pointerenter', warmOppositeThemeArtOnIntent, { passive: true });
      toggleEl.addEventListener('focusin', warmOppositeThemeArtOnIntent, { passive: true });
      toggleEl.addEventListener('pointerdown', warmOppositeThemeArtOnIntent, { passive: true });
      toggleEl.addEventListener('touchstart', warmOppositeThemeArtOnIntent, { passive: true });
    }

    var onFirstSoundGesture = function (e) {
      if (isSoundEnabled() && (!audioCtx || audioCtx.state !== 'running')) {
        unlockAudioFromGesture(e, false);
      }
    };
    document.addEventListener('pointerdown', onFirstSoundGesture, { capture: true, passive: true });
    document.addEventListener('touchstart', onFirstSoundGesture, { capture: true, passive: true });
    document.addEventListener('keydown', onFirstSoundGesture, { capture: true, passive: true });

    window.addEventListener('pagehide', function (e) {
      if (!e.persisted && audioCtx && audioCtx.state !== 'closed' && typeof audioCtx.close === 'function') {
        try {
          Promise.resolve(audioCtx.close()).catch(function () {});
        } catch (_) {}
        audioCtx = null;
      }
    });

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var settingsBtn = t.closest('[data-settings-toggle]');
      if (settingsBtn) {
        if (isSoundEnabled()) unlockAudioFromGesture(e, false);
        var pop = document.getElementById('nav-settings-popover');
        setSettingsOpen(pop ? pop.hidden : false);
        return;
      }
      var themeBtn = t.closest('[data-theme-toggle]');
      if (themeBtn) {
        if (isSoundEnabled()) unlockAudioFromGesture(e, false);
        var originSnapshot = resolveWaveOrigin(
          themeBtn,
          document.documentElement.clientWidth || window.innerWidth || 1440,
          (window.visualViewport && window.visualViewport.height) || window.innerHeight || 900,
        );
        setSettingsOpen(false);
        toggleThemeWithWave(originSnapshot ? { x: originSnapshot.ox, y: originSnapshot.oy } : themeBtn);
        return;
      }
      var motionBtn = t.closest('[data-motion-toggle]');
      if (motionBtn) {
        window.__STUDIO_MOTION__.toggle();
        return;
      }
      var soundBtn = t.closest('[data-sound-toggle]');
      if (soundBtn) {
        var willEnable = !isSoundEnabled();
        if (willEnable) {
          unlockAudioFromGesture(e, true);
        }
        window.__STUDIO_SOUND__.toggle();
        return;
      }
      var replayEl = t.closest('[data-replay-intro]');
      if (replayEl) {
        if (isSoundEnabled()) unlockAudioFromGesture(e, false);
        setSettingsOpen(false);
        return;
      }
      var popEl = document.getElementById('nav-settings-popover');
      if (popEl && !popEl.hidden && !t.closest('.nav-settings-wrap')) {
        setSettingsOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var popEl = document.getElementById('nav-settings-popover');
        if (popEl && !popEl.hidden) {
          setSettingsOpen(false);
          var btn = document.getElementById('nav-settings-btn');
          if (btn && btn.focus) btn.focus({ preventScroll: true });
        }
      }
    });

    try {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq && typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', function (ev) {
          if (!readStorage('local', THEME_KEY)) {
            applyTheme(ev.matches ? 'dark' : 'light', false);
          }
        });
      }
      var rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (rmq && typeof rmq.addEventListener === 'function') {
        rmq.addEventListener('change', function (ev) {
          if (!readStorage('local', MOTION_KEY)) {
            applyMotionPref(ev.matches, false);
          }
        });
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireUi, { once: true });
  } else {
    wireUi();
  }
})();
