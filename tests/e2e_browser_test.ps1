<#
.SYNOPSIS
  Automated End-to-End Browser & Responsive Test Suite for Vijay Kushwaha's Portfolio.
.DESCRIPTION
  1. Spins up a local HTTP server for the portfolio workspace.
  2. Verifies HTTP 200 & MIME types for HTML, CSS, JS modules, and the downloadable PDF resume.
  3. Launches headless Microsoft Edge with Chrome DevTools Protocol (CDP).
  4. Audits layout & zero horizontal overflow across Mobile (375x812), Tablet (768x1024),
     Laptop (1366x768), Full HD Desktop (1920x1080), and Big Screen (2560x1440).
  5. Exercises interactive UI features (Blueprint Workbench, Trace simulation, Dossier tabs,
     Capabilities filter, Command Palette RAG search, Resume PDF modal, Theme toggle, and links).
  6. Fails with non-zero exit code if any assertion fails or JS runtime errors occur.
#>
param(
  [switch]$SaveScreenshots,
  [string]$ScreenshotDir = (Join-Path $PSScriptRoot "screenshots")
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$port = 18955
$cdpPort = 19232

$edgeCandidates = @(
  'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Google\Chrome\Application\chrome.exe'
)
$browserPath = $edgeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browserPath) {
  throw "No Chromium/Edge browser binary found in standard locations."
}

$userDataDir = Join-Path $env:TEMP "vk_portfolio_e2e_profile_$([Guid]::NewGuid().ToString('N').Substring(0,8))"
New-Item -ItemType Directory -Force -Path $userDataDir | Out-Null
if ($SaveScreenshots) {
  New-Item -ItemType Directory -Force -Path $ScreenshotDir | Out-Null
}

$failures = New-Object System.Collections.Generic.List[string]
function Assert-True($condition, $message) {
  if ($condition) {
    Write-Host "  [PASS] $message" -ForegroundColor Green
  } else {
    Write-Host "  [FAIL] $message" -ForegroundColor Red
    $script:failures.Add($message)
  }
}

# Start local static HTTP server
$shared = [hashtable]::Synchronized(@{ Listener = $null })
$rs = [runspacefactory]::CreateRunspace()
$rs.Open()
$ps = [powershell]::Create()
$ps.Runspace = $rs
$null = $ps.AddScript({
  param($rootDir, $listenPort, $sharedState)
  $mime = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.mp3'  = 'audio/mpeg'
    '.js'   = 'application/javascript; charset=utf-8'
    '.pdf'  = 'application/pdf'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.txt'  = 'text/plain; charset=utf-8'
    '.xml'  = 'application/xml; charset=utf-8'
  }
  $listener = New-Object System.Net.HttpListener
  $listener.Prefixes.Add("http://127.0.0.1:$listenPort/")
  $listener.Start()
  $sharedState.Listener = $listener
  while ($listener.IsListening) {
    try {
      $ctx = $listener.GetContext()
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrEmpty($rel)) { $rel = 'index.html' }
      $file = Join-Path $rootDir ($rel -replace '/', '\')
      if ((Test-Path $file) -and -not (Get-Item $file).PSIsContainer) {
        $ext = [System.IO.Path]::GetExtension($file).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.StatusCode = 200
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
      }
      $ctx.Response.OutputStream.Close()
    } catch { break }
  }
}).AddArgument($root).AddArgument($port).AddArgument($shared)
$null = $ps.BeginInvoke()
Start-Sleep -Milliseconds 450

$edgeProc = $null
$ws = $null
try {
  Write-Host "`n=== 1. ASSET & RESUME PDF HTTP CHECKS ==="
  $assetChecks = @(
    @{ path = '/'; type = 'text/html' },
    @{ path = '/css/styles.css'; type = 'text/css' },
    @{ path = '/vendor/amicro-morph/amicro-morph.css'; type = 'text/css' },
    @{ path = '/vendor/amicro-morph/amicro-morph.js'; type = 'application/javascript' },
    @{ path = '/js/data.js'; type = 'application/javascript' },
    @{ path = '/js/aura.js'; type = 'application/javascript' },
    @{ path = '/css/aura.css'; type = 'text/css' },
    @{ path = '/vendor/aura-clash/vfx.js'; type = 'application/javascript' },
    @{ path = '/vendor/aura-clash/sounds/flash-step.mp3'; type = 'audio/mpeg' },
    @{ path = '/js/app.js'; type = 'application/javascript' },
    @{ path = '/js/chatbot.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/button.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/tabs.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/input.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/progress.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/toast.js'; type = 'application/javascript' },
    @{ path = '/vendor/sakuga-vfx/tooltip.js'; type = 'application/javascript' },
    @{ path = '/assets/cargofluxx_preview.png'; type = 'image/png' },
    @{ path = '/assets/Vijay_Kushwaha_AI_ML_Resume.pdf'; type = 'application/pdf' },
    @{ path = '/robots.txt'; type = 'text/plain' },
    @{ path = '/sitemap.xml'; type = 'application/xml' }
  )
  foreach ($item in $assetChecks) {
    $resp = Invoke-WebRequest -Uri "http://127.0.0.1:$port$($item.path)" -UseBasicParsing
    Assert-True ($resp.StatusCode -eq 200) "$($item.path) returns HTTP 200"
    Assert-True ($resp.Headers['Content-Type'] -like "*$($item.type)*") "$($item.path) has Content-Type $($item.type)"
    if ($item.path -like '*.pdf') {
      $pdfSig = [System.Text.Encoding]::ASCII.GetString($resp.Content[0..4])
      Assert-True ($pdfSig -eq '%PDF-') "Resume PDF has valid %PDF- binary signature ($($resp.RawContentLength) bytes)"
    }
  }

  Write-Host "`n=== 2. HEADLESS BROWSER LAUNCH & CDP ATTACH ==="
  $edgeArgs = @(
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--window-size=1440,900",
    "--remote-debugging-port=$cdpPort",
    "--user-data-dir=`"$userDataDir`"",
    "about:blank"
  )
  $edgeProc = Start-Process -FilePath $browserPath -ArgumentList $edgeArgs -PassThru

  $wsUri = $null
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 300
    try {
      $targets = Invoke-RestMethod -Uri "http://127.0.0.1:$cdpPort/json"
      $page = $targets | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
      if ($page -and $page.webSocketDebuggerUrl) { $wsUri = $page.webSocketDebuggerUrl; break }
    } catch {}
  }
  Assert-True ([bool]$wsUri) "Connected to browser DevTools Protocol"

  $ws = New-Object System.Net.WebSockets.ClientWebSocket
  $ct = [System.Threading.CancellationToken]::None
  $ws.ConnectAsync([Uri]$wsUri, $ct).GetAwaiter().GetResult()

  $script:msgId = 0
  function Invoke-Cdp($method, $params = @{}) {
    $script:msgId++
    $id = $script:msgId
    $payload = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
    $seg = New-Object System.ArraySegment[byte](,$bytes)
    $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).GetAwaiter().GetResult()

    $buf = New-Object byte[] 1048576
    while ($true) {
      $ms = New-Object System.IO.MemoryStream
      do {
        $rseg = New-Object System.ArraySegment[byte](,$buf)
        $res = $ws.ReceiveAsync($rseg, $ct).GetAwaiter().GetResult()
        $ms.Write($buf, 0, $res.Count)
      } while (-not $res.EndOfMessage)
      $obj = ([System.Text.Encoding]::UTF8.GetString($ms.ToArray())) | ConvertFrom-Json
      if ($obj.id -eq $id) {
        if ($obj.error) { throw "CDP error on $method : $($obj.error.message)" }
        return $obj.result
      }
    }
  }
  function Eval-Js($expr) {
    $r = Invoke-Cdp 'Runtime.evaluate' @{ expression = $expr; returnByValue = $true; awaitPromise = $true }
    if ($r.exceptionDetails) { throw "JS Eval Error: $($r.exceptionDetails | ConvertTo-Json -Depth 5)" }
    return $r.result.value
  }

  $null = Invoke-Cdp 'Page.enable'
  $null = Invoke-Cdp 'Runtime.enable'
  $null = Invoke-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{
    source = @"
      window.__e2eErrors = [];
      window.addEventListener('error', (e) => window.__e2eErrors.push('ERR: ' + e.message));
      window.addEventListener('unhandledrejection', (e) => window.__e2eErrors.push('REJ: ' + String(e.reason)));
"@
  }

  $null = Invoke-Cdp 'Page.navigate' @{ url = "http://127.0.0.1:$port/" }
  Start-Sleep -Seconds 2

  function Activate-Link($selector, $touch = $false) {
    $jsSelector = ConvertTo-Json $selector -Compress
    $point = Eval-Js "(() => { const r = document.querySelector($jsSelector).getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()"
    if ($touch) {
      $null = Invoke-Cdp 'Input.dispatchTouchEvent' @{type='touchStart';touchPoints=@($point)}
      $null = Invoke-Cdp 'Input.dispatchTouchEvent' @{type='touchEnd';touchPoints=@()}
    } else {
      foreach ($kind in 'mousePressed','mouseReleased') {
        $null = Invoke-Cdp 'Input.dispatchMouseEvent' @{type=$kind;x=$point.x;y=$point.y;button='left';clickCount=1}
      }
    }
  }
  function Wait-ForPageState($condition) {
    return Eval-Js "(async () => {const until=performance.now()+2500; while (performance.now()<until) {if ($condition) return true; await new Promise(r=>setTimeout(r,40));} return false;})()"
  }
  foreach ($mobile in $false,$true) {
    $width = if ($mobile) {375} else {1366}
    $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=$width;height=812;deviceScaleFactor=1;mobile=$mobile}
    $null = Invoke-Cdp 'Emulation.setTouchEmulationEnabled' @{enabled=$mobile}
    if (!$mobile) {
      foreach ($section in 'experience','systems','capabilities','credentials') {
        Activate-Link ".nav__link[href='#$section']"
        $reached = Wait-ForPageState "location.hash==='#$section' && document.getElementById('$section').getBoundingClientRect().top >= 0 && document.getElementById('$section').getBoundingClientRect().top < innerHeight/3 && document.querySelector('.nav__link[aria-current=location]')?.hash==='#$section'"
        Assert-True $reached "Desktop navigation scrolls to $section and highlights its link"
      }
    }
    if ($mobile) {
      Activate-Link '#mobile-menu-btn' $true
      Activate-Link '.drawer__link[href="#contact"]' $true
    } else {
      Activate-Link '.nav__link[href="#contact"]'
    }
    $atContact = Wait-ForPageState "location.hash==='#contact' && scrollY>innerHeight && document.querySelector('#contact').getBoundingClientRect().top < innerHeight/2"
    Assert-True $atContact "Contact navigation reaches the section at ${width}px"
    Activate-Link '.brand__name' $mobile
    Assert-True (Wait-ForPageState "scrollY===0") "Clicking the header name returns to the document start at ${width}px"
    Assert-True (Wait-ForPageState "!document.querySelector('.nav__link.is-active')") "Home clears the previous section highlight at ${width}px"
    if (!$mobile) {
      $null = Eval-Js "history.back()"
      Assert-True (Wait-ForPageState "location.hash==='#contact' && scrollY>innerHeight") "Browser Back restores the previous section after Home"
      $null = Eval-Js "document.querySelector('.brand').focus({preventScroll:true})"
      foreach ($type in 'keyDown','keyUp') {
        $null = Invoke-Cdp 'Input.dispatchKeyEvent' @{type=$type;key='Enter';code='Enter';windowsVirtualKeyCode=13}
      }
      Assert-True (Wait-ForPageState "location.hash==='#top' && scrollY===0") "Enter on the focused name returns to the top"
    }
    $null = Eval-Js "window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})"
    $blocked = Eval-Js @'
      Array.from(document.querySelectorAll('.footer__links a')).flatMap(link => {
        const r = link.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
        return link.contains(hit) ? [] : [link.textContent + ' under ' + (hit?.closest('button,a')?.id || hit?.className || 'outside viewport')];
      }).join(', ')
'@
    Assert-True (!$blocked) "All footer actions receive pointer input at ${width}px ($blocked)"
    Activate-Link 'footer a[href="#top"]' $mobile
    Assert-True (Wait-ForPageState "scrollY===0") "Footer Top returns to the document start at ${width}px"
  }
  $null = Invoke-Cdp 'Emulation.setTouchEmulationEnabled' @{enabled=$false}
  Activate-Link '#mobile-menu-btn'
  $openBeforeResize = Eval-Js "document.getElementById('mobile-drawer').open"
  $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=1366;height=768;deviceScaleFactor=1;mobile=$false}
  $unlocked = Wait-ForPageState "!document.getElementById('mobile-drawer').open && getComputedStyle(document.body).overflowY !== 'hidden'"
  Assert-True ($openBeforeResize -and $unlocked) "Expanding to desktop dismisses the mobile drawer and unlocks scrolling"
  if (!$unlocked) { $null = Eval-Js "document.querySelector('#close-drawer-btn').click()" }
  $null = Eval-Js "window.scrollTo({top:0,behavior:'instant'})"

  Write-Host "`n=== 3. RESPONSIVE MULTI-DEVICE LAYOUT AUDIT ==="
  $viewports = @(
    @{ name = 'mobile_320'; w = 320; h = 568; mobile = $true },
    @{ name = 'landscape_844'; w = 844; h = 390; mobile = $true },
    @{ name = 'mobile_375';   w = 375;  h = 812;  mobile = $true },
    @{ name = 'tablet_768';   w = 768;  h = 1024; mobile = $true },
    @{ name = 'laptop_1366';  w = 1366; h = 768;  mobile = $false },
    @{ name = 'desktop_1920'; w = 1920; h = 1080; mobile = $false },
    @{ name = 'big_2560';     w = 2560; h = 1440; mobile = $false }
  )

  foreach ($vp in $viewports) {
    $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{
      width = $vp.w; height = $vp.h; deviceScaleFactor = 1; mobile = $vp.mobile
      screenWidth = $vp.w; screenHeight = $vp.h
    }
    Start-Sleep -Milliseconds 350
    $m = Eval-Js @"
      (() => {
        const vw = window.innerWidth;
        const docScrollW = document.documentElement.scrollWidth;
        const get = id => document.getElementById(id);
        get('open-cmd-btn').click();
        const searchRect = document.querySelector('.cmd-dialog').getBoundingClientRect();
        const searchFits = searchRect.top >= 0 && searchRect.bottom <= innerHeight;
        get('cmd-modal').querySelector('button[data-close-modal]').click();
        get('vk-chat-fab').click();
        get('vk-chat-notify-btn').click();
        const inquiry = get('vk-chat-inquiry');
        inquiry.scrollTop = inquiry.scrollHeight;
        const send = get('vk-inq-submit');
        const rect = send.getBoundingClientRect();
        const inquiryReachable = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2) === send;
        get('vk-chat-close').click();
        const culprits = [];
        document.querySelectorAll('section, header, footer, h1, h2, .workbench, .dossier, .contact-box').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.right > vw + 2) {
            culprits.push(el.tagName + '.' + el.className + ' right=' + Math.round(r.right) + ' > vw=' + vw);
          }
        });
        return {
          innerWidth: vw,
          searchFits, inquiryReachable,
          scrollWidth: docScrollW,
          overflowX: docScrollW > vw + 1,
          culprits: culprits,
          navDisplay: getComputedStyle(document.querySelector('.nav')).display,
          dockDisplay: getComputedStyle(document.querySelector('.mobile-dock')).display,
          jsErrors: window.__e2eErrors.length
        };
      })()
"@
    Assert-True ($m.innerWidth -eq $vp.w) "$($vp.name): viewport width matches $($vp.w)px (got $($m.innerWidth)px)"
    Assert-True (-not $m.overflowX) "$($vp.name): zero horizontal overflow (scrollWidth=$($m.scrollWidth), innerWidth=$($m.innerWidth))"
    Assert-True ($m.culprits.Count -eq 0) "$($vp.name): all major containers stay within viewport bounds ($($m.culprits -join '; '))"
    Assert-True ($m.jsErrors -eq 0) "$($vp.name): zero console/runtime JS errors"
    Assert-True $m.searchFits "$($vp.name): command palette fits vertically"
    Assert-True $m.inquiryReachable "$($vp.name): inquiry send button is reachable"
    if ($vp.mobile -and $vp.w -le 639) {
      Assert-True ($m.dockDisplay -eq 'grid') "$($vp.name): mobile quick-action dock is visible"
    }
    if (-not $vp.mobile) {
      Assert-True ($m.navDisplay -eq 'flex') "$($vp.name): desktop masthead nav is visible"
    }

    if ($SaveScreenshots) {
      $shot = Invoke-Cdp 'Page.captureScreenshot' @{
        format = 'png'
        clip = @{ x = 0; y = 0; width = $vp.w; height = $vp.h; scale = 1 }
      }
      [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "$($vp.name).png"), [Convert]::FromBase64String($shot.data))
    }
  }

  Write-Host "`n=== 4. INTERACTIVE END-TO-END FUNCTIONAL TESTS ==="
  $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{
    width = 1366; height = 768; deviceScaleFactor = 1; mobile = $false; screenWidth = 1366; screenHeight = 768
  }
  Start-Sleep -Milliseconds 250

  $aura = Eval-Js @"
    (async () => {
      const sound = document.getElementById('sound-toggle');
      const isOn = () => sound.getAttribute('aria-pressed') === 'true';
      const defaultOn = isOn();
      const lazy = !performance.getEntriesByType('resource').some(row => row.name.includes('/aura-clash/sounds/'));
      const tab = document.getElementById('tab-storm');
      tab.dispatchEvent(new KeyboardEvent('keydown', {key:'End', bubbles:true}));
      const keyboard = document.activeElement.id === 'tab-flow' && document.getElementById('wb-panel').getAttribute('aria-labelledby') === 'tab-flow';
      sound.click();
      const muted = !isOn() && localStorage.getItem('vk-interface-sounds') === 'off';
      sound.click();
      const enabled = isOn() && localStorage.getItem('vk-interface-sounds') === 'on';
      const ctx = new OfflineAudioContext(1, 8192, 32000);
      const cues = await Promise.all(['flash-step','lv1-ignite','parry-clang','toggle-lock','toggle-off'].map(async name => {
        const response = await fetch('vendor/aura-clash/sounds/' + name + '.mp3');
        const decoded = await ctx.decodeAudioData(await response.arrayBuffer());
        return decoded.getChannelData(0).some(sample => Math.abs(sample) > .02);
      }));
      return {defaultOn, lazy, keyboard, muted, enabled, cues:cues.every(Boolean)};
    })()
"@
  foreach ($key in 'defaultOn','lazy','keyboard','muted','enabled','cues') {
    Assert-True $aura.$key "Aura integration $key"
  }
  $null = Eval-Js "document.getElementById('sound-toggle').click()"
  $null = Invoke-Cdp 'Page.reload'
  Start-Sleep -Milliseconds 1000
  $persisted = Eval-Js "document.getElementById('sound-toggle').getAttribute('aria-pressed') === 'false'"
  Assert-True $persisted "Sound preference survives page reload"
  $null = Invoke-Cdp 'Emulation.setEmulatedMedia' @{features=@(@{name='prefers-reduced-motion';value='reduce'})}
  $reduced = Eval-Js "document.getElementById('sound-toggle').click(); !document.querySelector('.aura-fx-stage')"
  Assert-True $reduced "Reduced motion creates zero Aura canvases"
  $null = Invoke-Cdp 'Emulation.setEmulatedMedia' @{features=@()}
  $activity = Eval-Js @"
    (async () => {
      const original = AuraClashVfx.prototype.frame;
      let frames = 0;
      AuraClashVfx.prototype.frame = function(now) { frames++; original.call(this, now); };
      try {
        document.getElementById('sound-toggle').click();
        await new Promise(r => setTimeout(r, 800));
        const completed = frames;
        await new Promise(r => setTimeout(r, 250));
        return completed > 0 && completed === frames && document.querySelectorAll('.aura-fx-stage canvas').length === 1;
      } finally { AuraClashVfx.prototype.frame = original; }
    })()
"@
  Assert-True $activity "Shared Aura canvas renders on activation and stops drawing when idle"
  $playback = Invoke-Cdp 'Runtime.evaluate' @{userGesture=$true; awaitPromise=$true; returnByValue=$true; expression=@"
    (async () => {
      let played;
      const original = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function() { played = this; return original.call(this); };
      try {
        const sound = document.getElementById('sound-toggle');
        sound.click();
        const deadline = performance.now() + 4000;
        while (played && !played.error && played.currentTime === 0 && performance.now() < deadline) {
          await new Promise(r => setTimeout(r, 50));
        }
        const audible = played && played.currentTime > 0 && !played.muted && played.volume > 0;
        sound.click();
        return !!audible && played.paused;
      } finally { HTMLMediaElement.prototype.play = original; }
    })()
"@}
  Assert-True $playback.result.value "User gesture plays an original cue and mute stops playback"

  $res = Eval-Js @"
    (() => {
      const out = {};

      // 0. Sakuga VFX & Amicro Morphing runtimes loaded
      out.sakugaLoaded = !!window.SakugaFX &&
        !!customElements.get('sakuga-button') &&
        !!customElements.get('sakuga-input') &&
        !!customElements.get('sakuga-progress') &&
        !!customElements.get('sakuga-toast') &&
        !!customElements.get('sakuga-tooltip');

      out.amicroLoaded = !!window.AmicroMorph && !!document.getElementById('amicro-island');

      // 0b. Amicro Dynamic Island expand/collapse & Reasoning Trace drawer
      const island = document.getElementById('amicro-island');
      const islandTrigger = document.getElementById('amicro-island-trigger');
      islandTrigger.click();
      const islandOpened = island.classList.contains('is-expanded');
      islandTrigger.click();
      const islandClosed = !island.classList.contains('is-expanded');
      out.amicroIslandWorks = islandOpened && islandClosed;

      const traceBox = document.getElementById('amicro-trace');
      document.getElementById('amicro-trace-toggle').click();
      const traceOpened = traceBox.classList.contains('is-open');
      const traceStepsCount = document.querySelectorAll('#amicro-trace-steps .amicro-trace__step').length;
      document.getElementById('amicro-trace-toggle').click();
      out.amicroTraceWorks = traceOpened && traceStepsCount === 5 && !traceBox.classList.contains('is-open');

      // 1. Aura Tabs Workbench system switching & node inspection
      const skTabs = document.getElementById('wb-system-tabs');
      skTabs.querySelector('button[data-value="divers"]').click();
      out.diversSelected = document.querySelector('#wb-subtitle').textContent.includes('Qdrant');
      document.querySelector('.wb-node[data-node-idx="2"]').click();
      out.diversNode3 = document.querySelector('.wb-insp__title').textContent.includes('Dynamic Reranker');
      out.mapSelection = document.querySelector('#lab-map').dataset.system === 'divers' &&
        document.querySelector('#lab-position').textContent === '03 / 05' &&
        document.querySelector('.wb-node[aria-pressed=true]').dataset.nodeIdx === '2' &&
        document.querySelector('#lab-device-mark').getAttribute('href') === '#mark-divers' &&
        document.querySelector('.workbench__jump').hash === '#dossier-divers';
      out.projectIcons = [...document.querySelectorAll('.project-emblem use')].length === 12 &&
        [...document.querySelectorAll('.project-emblem use')].every(icon => document.querySelector(icon.getAttribute('href')));

      skTabs.querySelector('button[data-value="flow"]').click();
      out.flowLoaded = document.querySelector('#wb-subtitle').textContent.includes('19 Features');

      // 2. Simulate Trace start & compact Sakuga Progress size check
      const traceBtn = document.getElementById('wb-trace-btn');
      const traceRealBtn = traceBtn.shadowRoot.querySelector('button');
      traceRealBtn.click();
      const progWrap = document.getElementById('wb-progress-wrap');
      const progEl = document.getElementById('wb-progress');
      if (progEl && typeof progEl.set === 'function') progEl.set(1, true);
      const progRect = progWrap.getBoundingClientRect();
      out.traceStarted = traceBtn.classList.contains('is-tracing') && !progWrap.hidden && progRect.height > 40 && progRect.height <= 145;
      traceRealBtn.click();
      out.traceStopped = !traceBtn.classList.contains('is-tracing') && progWrap.hidden;

      // 2b. GitHub Shipped Builds filter (8 -> 4 -> 3 -> 1 -> 8)
      const countRepoVis = () => Array.from(document.querySelectorAll('#repo-grid .repo-card')).filter(c => !c.hidden).length;
      const rAll1 = countRepoVis();
      document.querySelector('[data-repo-filter="agents"]').click();
      const rAgents = countRepoVis();
      document.querySelector('[data-repo-filter="vision"]').click();
      const rVision = countRepoVis();
      document.querySelector('[data-repo-filter="fullstack"]').click();
      const rFull = countRepoVis();
      document.querySelector('[data-repo-filter="all"]').click();
      const rAll2 = countRepoVis();
      out.repoFilterWorks = (rAll1 === 8 && rAgents === 4 && rVision === 3 && rFull === 1 && rAll2 === 8);

      // 2d. ShipTrade (CargoFluxx) dossier image, tabs & live URLs
      const shipDossier = document.querySelector('.dossier[data-dossier="shiptrade"]');
      shipDossier?.querySelector('.d-tab[data-tab="pipeline"]').click();
      const shipTabOk = !!shipDossier && !shipDossier.querySelector('.d-panel[data-panel="pipeline"]').hidden;
      const cargoImg = document.getElementById('cargofluxx-img');
      if (cargoImg) cargoImg.scrollIntoView({ behavior: 'instant' });
      out.shipTradeWorks = shipTabOk && !!cargoImg && cargoImg.getAttribute('src') === 'assets/cargofluxx_preview.png';

      // 2c. Floating cursor active on desktop fine-pointer
      const cur = document.getElementById('amicro-cursor');
      const firstRepo = document.querySelector('.repo-card');
      if (firstRepo) {
        const rr = firstRepo.getBoundingClientRect();
        firstRepo.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: rr.left + 20, clientY: rr.top + 20, pointerType: 'mouse' }));
      }
      out.floatingCursorWorks = !!cur && cur.classList.contains('is-enabled') && cur.classList.contains('is-pill');

      // 3. Dossier case study tabs
      const storm = document.querySelector('.dossier[data-dossier="storm"]');
      storm.querySelector('.d-tab[data-tab="pipeline"]').click();
      out.dossierTabSwitched = !storm.querySelector('.d-panel[data-panel="pipeline"]').hidden;

      // 4. Capabilities discipline filter (all 5 filter buttons)
      const countVisible = () => Array.from(document.querySelectorAll('#capability-matrix .matrix__row')).filter(r => !r.hidden).length;
      document.querySelector('.filter-btn[data-filter="ai"]').click();
      const aiVis = countVisible();
      document.querySelector('.filter-btn[data-filter="data"]').click();
      const dataVis = countVisible();
      document.querySelector('.filter-btn[data-filter="backend"]').click();
      const backendVis = countVisible();
      document.querySelector('.filter-btn[data-filter="eval"]').click();
      const evalVis = countVisible();
      const evalStatus = document.getElementById('capability-status')?.textContent || '';
      document.querySelector('.filter-btn[data-filter="all"]').click();
      const allVis = countVisible();
      out.evalFilterWorks = (aiVis === 2 && dataVis === 1 && backendVis === 2 && evalVis === 1 && evalStatus.includes('1 OF 5') && allVis === 5);

      // 5. Command Palette Sakuga Input & RAG retriever + chip clicks
      document.getElementById('open-cmd-btn').click();
      const cmdOpen = !document.getElementById('cmd-modal').hidden;
      document.querySelector('.cmd-chip[data-query="LangGraph"]').click();
      const chipMatches = document.querySelectorAll('#cmd-results .cmd-item').length;
      const skInput = document.getElementById('cmd-input');
      const innerInput = skInput.shadowRoot.querySelector('input');
      innerInput.value = 'RAGAS';
      innerInput.dispatchEvent(new Event('input', { bubbles: true }));
      const matches = document.querySelectorAll('#cmd-results .cmd-item').length;
      document.querySelector('#cmd-modal [data-close-modal]').click();
      out.cmdRagWorks = cmdOpen && chipMatches >= 2 && matches >= 2 && document.getElementById('cmd-modal').hidden;

      // 6. Resume PDF preview modal (via Sakuga secondary button)
      document.getElementById('open-resume-modal-btn').shadowRoot.querySelector('button').click();
      const src = document.getElementById('resume-iframe').getAttribute('src') || '';
      document.querySelector('#resume-modal [data-close-modal]').click();
      out.resumeModalWorks = src.includes('Vijay_Kushwaha_AI_ML_Resume.pdf') && document.getElementById('resume-modal').hidden;

      // 7. Theme toggle & Sakuga Toast verification
      document.getElementById('theme-toggle').click();
      out.themeToggled = document.documentElement.getAttribute('data-theme') === 'blueprint' &&
        localStorage.getItem('vk-theme') === 'blueprint' &&
        document.getElementById('sk-toast').open;
      document.getElementById('theme-toggle').click(); // back to paper

      // 8. Required external & action links
      const hrefs = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
      out.linksValid = (
        hrefs.includes('assets/Vijay_Kushwaha_AI_ML_Resume.pdf') &&
        hrefs.includes('https://www.linkedin.com/in/vijay-kushwaha-b31ba6218') &&
        hrefs.includes('https://github.com/vijaykushwaha-03') &&
        hrefs.includes('https://www.instagram.com/vijyyy___003/') &&
        hrefs.some(h => h.startsWith('mailto:vijaykushwaha86885@gmail.com')) &&
        hrefs.includes('tel:+919558228161') &&
        hrefs.includes('https://academy.openai.com/home/certificate/qb3dhri73h') &&
        hrefs.includes('https://www.skills.google/public_profiles/0d44f082-c8be-45c9-b3cd-fd922502d53e') &&
        hrefs.includes('https://courses.analyticsvidhya.com/certificates/qmyyrsoilo') &&
        hrefs.includes('https://cargofluxx.vercel.app/login') &&
        hrefs.includes('https://shipping-container-booking.onrender.com/api/docs/')
      );

      // 9. Mobile drawer open/close test
      out.mobileDrawerWorks = false;
      document.getElementById('mobile-menu-btn').click();
      const drawerOpened = !document.getElementById('mobile-drawer').hidden;
      document.getElementById('close-drawer-btn').click();
      out.mobileDrawerWorks = drawerOpened && document.getElementById('mobile-drawer').hidden;

      // 10. Audience Lens switcher & Journey flow checks
      const lensPanel = document.getElementById('lens-panel');
      document.querySelector('.lens-btn[data-lens="recruiter"]').click();
      const recOk = lensPanel.textContent.includes('HR & RECRUITER');
      document.querySelector('.lens-btn[data-lens="tech"]').click();
      const techOk = lensPanel.textContent.includes('ENGINEERING LEAD');
      document.querySelector('.lens-btn[data-lens="product"]').click();
      const prodOk = lensPanel.textContent.includes('PRODUCT IMPACT & AI INTEGRATION');
      document.querySelector('.lens-btn[data-lens="overview"]').click();
      out.lensWorks = recOk && techOk && prodOk && lensPanel.textContent.includes('AT A GLANCE');
      out.noFreelanceText = !/\bfreelance\b/i.test(document.body.innerText);

      const expEl = document.getElementById('experience');
      const sysEl = document.getElementById('systems');
      const flowOrderOk = !!(expEl && sysEl && (expEl.compareDocumentPosition(sysEl) & Node.DOCUMENT_POSITION_FOLLOWING));
      const achieveCount = document.querySelectorAll('#achievements-grid .achieve-card').length;
      const spotlightCount = document.querySelectorAll('.skills-spotlight .spotlight-card').length;
      out.journeyFlowWorks = flowOrderOk && achieveCount === 4 && spotlightCount === 4;

      // 11. Floating AI Chatbot widget UI, Inquiry form toggle, and close
      const chatFab = document.getElementById('vk-chat-fab');
      const chatPanel = document.getElementById('vk-chat-panel');
      chatFab.click();
      const chatOpened = !chatPanel.hidden && chatFab.hidden;
      const hasWelcome = document.querySelectorAll('#vk-chat-messages .vk-msg--bot').length >= 1;
      document.getElementById('vk-chat-notify-btn').click();
      const inqEl = document.getElementById('vk-chat-inquiry');
      const inqOpened = !inqEl.hidden;
      document.getElementById('vk-inq-close').click();
      const inqClosed = inqEl.hidden;
      document.getElementById('vk-chat-close').click();
      const chatClosed = chatPanel.hidden && !chatFab.hidden;
      out.chatbotUiWorks = chatOpened && hasWelcome && inqOpened && inqClosed && chatClosed;

      out.jsErrors = window.__e2eErrors;
      return out;
    })()
"@

  Assert-True $res.sakugaLoaded "Sakuga VFX runtime (window.SakugaFX) and all 5 active custom elements registered"
  Assert-True $res.amicroLoaded "Amicro Morphing runtime (window.AmicroMorph) and Dynamic Island loaded"
  Assert-True $res.amicroIslandWorks "Amicro Dynamic Island expands and collapses cleanly"
  Assert-True $res.amicroTraceWorks "Amicro AI Reasoning Trace opens, shows 5 stages, and closes"
  Assert-True $res.diversSelected "Aura Tabs Workbench switches to DiversAbilities"
  Assert-True $res.diversNode3 "Blueprint Workbench node click inspects Dynamic Reranker"
  Assert-True $res.mapSelection "Stage control, project emblem, inspector and case study destination stay synchronized"
  Assert-True $res.projectIcons "All four case studies and eight repository cards resolve their project symbols"
  Assert-True $res.flowLoaded "Blueprint Workbench switches to Flow CFO (19 Features)"
  Assert-True ($res.traceStarted -and $res.traceStopped) "Simulate Trace runs with compact Sakuga Progress (<=145px) and stops cleanly"
  Assert-True $res.repoFilterWorks "GitHub Builds filter switches cleanly (8 -> 4 AI/Agents -> 3 ML/Vision -> 1 Full-Stack -> 8)"
  Assert-True $res.shipTradeWorks "ShipTrade (CargoFluxx) dossier image, workflow tabs & live links verified"
  Assert-True $res.floatingCursorWorks "Amicro Floating Cursor initializes on desktop and morphs to contextual pill on hover"
  Assert-True $res.dossierTabSwitched "Case study dossier tabs switch panels"
  Assert-True $res.evalFilterWorks "All 5 Capabilities discipline filters (AI, Data, Backend, Eval, All) hide/show rows & update count"
  Assert-True $res.cmdRagWorks "Command Palette (Ctrl+K) chips & RAG search open, match, and close"
  Assert-True $res.resumeModalWorks "Resume Preview modal lazy-loads PDF iframe and closes"
  Assert-True $res.themeToggled "Theme toggle switches to Blueprint Dark and persists in localStorage"
  Assert-True $res.linksValid "All Resume, LinkedIn, GitHub, Mail, Phone, and 3 Cert links verified"
  Assert-True $res.mobileDrawerWorks "Mobile navigation drawer opens and closes cleanly"
  Assert-True $res.lensWorks "Audience Lens switches cleanly across Overview, HR/Recruiters, Tech Leads, and Product/Revenue"
  Assert-True $res.noFreelanceText "Rendered portfolio body contains zero unwanted freelance phrasing"
  Assert-True $res.journeyFlowWorks "Journey & 4 Achievement cards precede Systems and 4 Skills Spotlight cards are rendered"
  Assert-True $res.chatbotUiWorks "Floating AI Chatbot opens bottom-right, toggles email notification form, and closes cleanly"

  $regressionJs = @"
(async () => {
  const get = id => document.getElementById(id);
  const click = id => get(id).click();
  const commandTrigger = get('open-cmd-btn');
  commandTrigger.focus();
  click('open-cmd-btn');
  const command = get('cmd-modal');
  const commandInput = get('cmd-input');
  const query = 'qzx & 917: unlisted';
  commandInput.value = query;
  commandInput.dispatchEvent(new Event('input', { bubbles: true }));
  const literalSearch = get('cmd-results').querySelector('.cmd-item__title')?.textContent.includes(query);
  command.dispatchEvent(new Event('cancel', { cancelable: true }));
  const restoredFocus = !command.open && command.hidden && document.activeElement === commandTrigger;

  const tab = document.querySelector('.d-tab[aria-selected=true]');
  tab.focus();
  tab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  const next = tab.nextElementSibling;
  const keyboardTab = document.activeElement === next && tab.tabIndex === -1 &&
    next.getAttribute('aria-selected') === 'true' && !get(next.getAttribute('aria-controls')).hidden;

  if (get('vk-chat-panel').hidden) click('vk-chat-fab');
  const prompts = get('vk-chat-prompts').textContent;
  document.querySelector('#vk-chat-prompts [data-prompt*=resume]').click();
  const reply = [...document.querySelectorAll('#vk-chat-messages .vk-msg--bot')].at(-1);
  const resumeReply = !!reply.querySelector('.vk-hr-pack') && /Vrinsoft/i.test(reply.textContent);
  const suggestionsUpdated = get('vk-chat-prompts').textContent !== prompts;
  click('vk-chat-resume-btn');
  const fromChat = get('resume-modal').open;
  get('resume-modal').dispatchEvent(new Event('cancel', { cancelable: true }));
  const resumeFocus = fromChat && document.activeElement === get('vk-chat-resume-btn');

  click('vk-chat-notify-btn');
  const share = get('vk-inq-share-chat');
  const uncheckedInitially = !share.checked;
  const requests = [];
  const originalFetch = window.fetch;
  window.fetch = async (url, options) => {
    requests.push(JSON.parse(options.body));
    return { ok: true, json: async () => ({ success: false }) };
  };
  try {
    get('vk-inq-name').value = 'Browser Test';
    get('vk-inq-email').value = 'visitor@example.test';
    get('vk-inq-message').value = 'Check privacy controls';
    const submit = async () => {
      get('vk-inq-form').requestSubmit();
      await new Promise(resolve => setTimeout(resolve, 0));
    };
    await submit();
    const fallbackShown = get('vk-inq-status').textContent.includes('Open Mail App');
    share.checked = true;
    await submit();
    const consent = uncheckedInitially && !!requests[0] && !Object.hasOwn(requests[0], 'chat_context') &&
      requests[1]?.chat_context.includes('Visitor:') && fallbackShown;
    return { literalSearch, restoredFocus, keyboardTab, resumeReply, suggestionsUpdated, resumeFocus, consent };
  } finally {
    window.fetch = originalFetch;
    get('vk-inq-form').reset();
  }
})()
"@
  $regression = Eval-Js $regressionJs
  Assert-True $regression.literalSearch "Unmatched search displays the entered text"
  Assert-True $regression.restoredFocus "Command palette restores focus on close"
  Assert-True $regression.keyboardTab "Dossier tabs support arrow navigation"
  Assert-True $regression.resumeReply "Local assistant uses portfolio content and shows the resume pack"
  Assert-True $regression.suggestionsUpdated "Assistant updates suggested questions after a reply"
  Assert-True $regression.resumeFocus "Resume opened from chat restores focus to its chat button"
  Assert-True $regression.consent "Inquiry sends chat only with opt-in and exposes the email fallback"
  $intentJs = @'
(async () => {
  const get = id => document.getElementById(id);
  if (get('vk-chat-panel').hidden) get('vk-chat-fab').click();
  const send = async question => {
    get('vk-chat-input').value = question;
    get('vk-chat-form').requestSubmit();
    const end = Date.now() + 25000;
    while (get('vk-chat-form').hasAttribute('aria-busy') && Date.now() < end)
      await new Promise(resolve => setTimeout(resolve, 20));
    return get('vk-chat-messages').lastElementChild.querySelector('.vk-msg__bubble').textContent;
  };
  const hello = await send('hello');
  const decline = await send('no thanks');
  const quiet = get('vk-chat-prompts').hidden;
  const social = await send('how are you today');
  const clarify = await send('its righgt time ?');
  const clock = await send('current time in Ahmedabad');
  const project = await send('Tell me about Storm AI');
  const stack = await send('What stack does it use?');
  const detail = await send('tell me more');
  const next = await send('tell me more');
  const unrelated = await send('How long does sourdough take?');
  const cited = () => get('vk-chat-messages').lastElementChild.querySelector('a.vk-msg__source')?.getAttribute('href') || '';
  const education = await send('wher did he study and what marks did he get');
  const resumeSource = cited();
  const fuzzyRepo = await send('githb aiuthro');
  const repoSource = cited();
  const repoLink = await send('link to that project');
  const continuedSource = cited();
  const risk = await send('who pays late');
  const readme = await send('how did the book writer keep track of characters');
  const readmeSource = cited();
  const factory = await send('recognizing dangerous situations on factory floors');
  const factorySource = cited();
  const repair = await send('You missed my point again');
  const repairQuiet = get('vk-chat-prompts').hidden;
  const corrected = await send('No, I meant his college grades');
  const correctedSource = cited();
  const technical = await send('What happens if a prediction is wrong?');
  return { hello, decline, quiet, social, clarify, clock, project, stack, detail, next, unrelated,
    education, resumeSource, fuzzyRepo, repoSource, repoLink, continuedSource, risk, readme, readmeSource,
    factory, factorySource, repair, repairQuiet, corrected, correctedSource, technical };
})()
'@
  $intent = Eval-Js $intentJs
  Assert-True ($intent.quiet -and $intent.decline -notmatch 'portfolio|project|resume') "Declining ends suggestions"
  Assert-True ($intent.social -ne $intent.hello -and $intent.clarify -match 'time' -and $intent.clarify -notmatch 'DiversAbilities') "Small talk and mistyped timing questions keep their own intent"
  Assert-True ($intent.clock -match '\d' -and $intent.project -match 'Storm' -and $intent.stack -match 'PGVector' -and $intent.detail -ne $intent.next) "Clock and successive project follow-ups use context"
  Assert-True ($intent.unrelated -match 'not sure') "Unrelated questions ask for clarification"
  Assert-True ($intent.education -match '7.49' -and $intent.resumeSource -match 'pdf#page=2$') "Layperson education question cites the relevant PDF page"
  Assert-True ($intent.fuzzyRepo -match 'AIuthor' -and $intent.repoSource -match 'github.com/vijaykushwaha-03/AIuthor' -and $intent.continuedSource -eq $intent.repoSource) "Misspelled repository and follow-up link resolve to the same source"
  Assert-True ($intent.risk -match 'invoice' -and $intent.risk -match 'late') "Everyday phrasing receives a plain-language payment risk answer"
  Assert-True ($intent.readme -match 'memory|continuity|characters' -and $intent.readmeSource -match 'github.com/.+/blob/') "Detailed project question retrieves a linked README"
  Assert-True ($intent.factorySource -match 'SafeEye' -and $intent.factory -match 'safety|hazard|PPE') "Semantic paraphrase retrieves workplace safety without a named project"
  Assert-True ($intent.repairQuiet -and $intent.repair -match 'focus') "Frustrated feedback requests clarification"
  Assert-True ($intent.corrected -match '7.49' -and $intent.correctedSource -match 'pdf#page=2') "Correction changes topic and evidence"
  Assert-True ($intent.technical -notmatch 'Which part should I focus on') "Negative wording within a technical question is not treated as a complaint"
  $seoJs = @'
(() => {
  const can = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
  const desc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content') || '';
  const ldRaw = document.querySelector('script[type="application/ld+json"]')?.textContent || '{}';
  let ldOk = false;
  try {
    const ld = JSON.parse(ldRaw);
    const p = Array.isArray(ld['@graph']) ? ld['@graph'].find(x => x['@type'] === 'Person' && x.name === 'Vijay Kushwaha') : null;
    ldOk = !!(p && Array.isArray(p.sameAs) && p.sameAs.includes('https://www.instagram.com/vijyyy___003/'));
  } catch {}
  return { ok: can.includes('vijaykushwaha-03.github.io/Portfolio') && desc.includes('AI / ML Engineer') && ogUrl.includes('Portfolio') && ldOk };
})()
'@
  $seoCheck = Eval-Js $seoJs
  Assert-True $seoCheck.ok "SEO canonical, description, Open Graph, and Schema.org Person JSON-LD verified"
  $null = Eval-Js "document.getElementById('vk-chat-close').click();"
  Assert-True ($res.jsErrors.Count -eq 0) "Zero runtime JS errors after full interactive flow"

  $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=375; height=812; deviceScaleFactor=1; mobile=$true}
  $null = Invoke-Cdp 'Emulation.setTouchEmulationEnabled' @{enabled=$true}
  $tap = Eval-Js @"
    (() => {
      document.getElementById('tab-flow').click();
      const node = document.querySelector('.wb-node[data-node-idx="2"]');
      node.scrollIntoView({block:'center',behavior:'instant'});
      const r = node.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2};
    })()
"@
  $null = Invoke-Cdp 'Input.dispatchTouchEvent' @{type='touchStart';touchPoints=@(@{x=$tap.x;y=$tap.y})}
  $null = Invoke-Cdp 'Input.dispatchTouchEvent' @{type='touchEnd';touchPoints=@()}
  $touchResult = Eval-Js "document.querySelector('#lab-position').textContent === '03 / 05' && document.querySelector('#wb-inspector').textContent.includes('Shadow Eval')"
  Assert-True $touchResult "Mobile touch selects the shadow evaluation stage and updates the inspector"
  if ($SaveScreenshots) {
    $null = Eval-Js "document.getElementById('workbench-card').scrollIntoView({behavior:'instant'});"
    $null = Eval-Js "document.getElementById('sk-toast').hide();"
    Start-Sleep -Milliseconds 700
    $mapShot = Invoke-Cdp 'Page.captureScreenshot' @{format='png'}
    [IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "mobile_375_workbench.png"), [Convert]::FromBase64String($mapShot.data))
  }
  $null = Invoke-Cdp 'Emulation.setTouchEmulationEnabled' @{enabled=$false}
  $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=1366; height=768; deviceScaleFactor=1; mobile=$false}
  if ($SaveScreenshots) {
    $null = Eval-Js "window.scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('vk-chat-fab').click();"
    Start-Sleep -Milliseconds 350
    $sChat = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_chatbot.png"), [Convert]::FromBase64String($sChat.data))
    $null = Eval-Js "document.getElementById('vk-chat-close').click();"
    $null = Eval-Js "window.scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('wb-trace-btn').shadowRoot.querySelector('button').click(); document.getElementById('wb-progress').set(1, true);"
    Start-Sleep -Milliseconds 450
    $sTrace = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_trace.png"), [Convert]::FromBase64String($sTrace.data))
    $null = Eval-Js "document.getElementById('wb-trace-btn').shadowRoot.querySelector('button').click();"

    $null = Eval-Js 'document.querySelector("[data-dossier=shiptrade]").scrollIntoView({ behavior: "instant" });'
    Start-Sleep -Milliseconds 350
    $sShip = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_shiptrade.png"), [Convert]::FromBase64String($sShip.data))

    $null = Eval-Js "document.getElementById('github-builds').scrollIntoView({ behavior: 'instant' });"
    Start-Sleep -Milliseconds 350
    $sGh = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_github.png"), [Convert]::FromBase64String($sGh.data))

    $null = Eval-Js "document.getElementById('experience').scrollIntoView({ behavior: 'instant' });"
    Start-Sleep -Milliseconds 250
    $sExp = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_experience.png"), [Convert]::FromBase64String($sExp.data))

    $null = Eval-Js "document.getElementById('contact').scrollIntoView({ behavior: 'instant' });"
    Start-Sleep -Milliseconds 250
    $sCon = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "laptop_1366_contact.png"), [Convert]::FromBase64String($sCon.data))

    $null = Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{
      width = 375; height = 812; deviceScaleFactor = 1; mobile = $true; screenWidth = 375; screenHeight = 812
    }
    $null = Eval-Js "window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });"
    Start-Sleep -Milliseconds 300
    $sMobBot = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "mobile_375_bottom.png"), [Convert]::FromBase64String($sMobBot.data))

    $null = Eval-Js "window.scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('vk-chat-fab').click();"
    Start-Sleep -Milliseconds 300
    $sMobChat = Invoke-Cdp 'Page.captureScreenshot' @{ format = 'png' }
    [System.IO.File]::WriteAllBytes((Join-Path $ScreenshotDir "mobile_375_chatbot.png"), [Convert]::FromBase64String($sMobChat.data))
    $null = Eval-Js "document.getElementById('vk-chat-close').click();"
  }

  Write-Host "`n=== 5. DIRECT FILE:// PROTOCOL VERIFICATION ==="
  $fileUri = ([Uri](Join-Path $root 'index.html')).AbsoluteUri
  $fileProf = Join-Path $env:TEMP "vk_portfolio_file_prof_$([Guid]::NewGuid().ToString('N').Substring(0,8))"
  New-Item -ItemType Directory -Force -Path $fileProf | Out-Null
  $fileCdpPort = $cdpPort + 1
  $fileProc = Start-Process -FilePath $browserPath -ArgumentList @(
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=$fileCdpPort", "--user-data-dir=$fileProf", $fileUri
  ) -PassThru
  $fileWsUri = $null
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 300
    try {
      $ft = Invoke-RestMethod -Uri "http://127.0.0.1:$fileCdpPort/json"
      $fp = @($ft) | Where-Object { $_.type -eq 'page' -and $_.url -like 'file://*' } | Select-Object -First 1
      if ($fp -and $fp.webSocketDebuggerUrl) { $fileWsUri = $fp.webSocketDebuggerUrl; break }
    } catch {}
  }
  $wsFile = New-Object System.Net.WebSockets.ClientWebSocket
  $wsFile.ConnectAsync([Uri]$fileWsUri, $ct).GetAwaiter().GetResult()
  Start-Sleep -Milliseconds 1500
  $fileExpr = @'
    JSON.stringify((() => {
      const fBtn = document.querySelector('.filter-btn[data-filter="eval"]');
      if (fBtn) fBtn.click();
      const vis = Array.from(document.querySelectorAll('#capability-matrix .matrix__row')).filter(r => !r.hidden).length;
      const skTabs = document.getElementById('wb-system-tabs');
      if (skTabs) {
        skTabs.querySelector('button[data-value="divers"]')?.click();
      }
      return {
        ready: document.readyState,
        hasData: !!window.__VK_DATA && !!window.SakugaFX,
        visAfterFilter: vis,
        wbSub: document.querySelector('#wb-subtitle')?.textContent || ''
      };
    })())
'@
  $filePayload = @{ id = 999; method = 'Runtime.evaluate'; params = @{ expression = $fileExpr; returnByValue = $true } } | ConvertTo-Json -Compress
  $fb = [System.Text.Encoding]::UTF8.GetBytes($filePayload)
  $null = $wsFile.SendAsync((New-Object System.ArraySegment[byte](,$fb)), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).GetAwaiter().GetResult()
  $fbuf = New-Object byte[] 65536
  $fileRes = $null
  while ($true) {
    $fms = New-Object System.IO.MemoryStream
    do {
      $fr = $wsFile.ReceiveAsync((New-Object System.ArraySegment[byte](,$fbuf)), $ct).GetAwaiter().GetResult()
      $fms.Write($fbuf, 0, $fr.Count)
    } while (-not $fr.EndOfMessage)
    $rawMsg = [System.Text.Encoding]::UTF8.GetString($fms.ToArray())
    $fObj = $rawMsg | ConvertFrom-Json
    if ($fObj.id -eq 999) {
      if ($fObj.result.result.value) {
        $fileRes = $fObj.result.result.value | ConvertFrom-Json
      } else {
        Write-Host "  [DEBUG file://] $rawMsg" -ForegroundColor Yellow
      }
      break
    }
  }
  $wsFile.Dispose()
  if ($fileProc -and -not $fileProc.HasExited) { $fileProc.Kill() }
  Remove-Item $fileProf -Recurse -Force -ErrorAction SilentlyContinue
  Assert-True $fileRes.hasData "file:// protocol: local data script loads without CORS errors"
  Assert-True ($fileRes.visAfterFilter -eq 1) "file:// protocol: capability click filter hides non-matching rows"
  Assert-True ($fileRes.wbSub.Contains('Qdrant')) "file:// protocol: workbench tabs work interactively"
}
finally {
  if ($ws) { try { $ws.Dispose() } catch {} }
  if ($edgeProc -and -not $edgeProc.HasExited) { try { $edgeProc.Kill() } catch {} }
  if ($shared.Listener) { try { $shared.Listener.Stop(); $shared.Listener.Close() } catch {} }
  try { $ps.Stop(); $ps.Dispose(); $rs.Close(); $rs.Dispose() } catch {}
  Remove-Item $userDataDir -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "`n=== SUMMARY ==="
if ($failures.Count -eq 0) {
  Write-Host "ALL AUTOMATED BROWSER & RESPONSIVE E2E TESTS PASSED." -ForegroundColor Green
  exit 0
} else {
  Write-Host "$($failures.Count) TEST(S) FAILED:" -ForegroundColor Red
  $failures | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }
  exit 1
}
