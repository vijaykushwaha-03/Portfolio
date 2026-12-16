# Source Code Guide

How the captured frontend code works, file by file. Line numbers refer to the formatted copies in [`source-code/readable/`](./source-code/readable/).

## What this code is

This is the **built** code that browsers download, not the author's original project. Formatting restored the layout, but not the original names or comments in minified files.

| Available | Not available |
|---|---|
| Page HTML, CSS, browser JavaScript | Original `.astro` and TypeScript files |
| 3D model, images, fonts, resume PDF | Worker (backend) code |
| Public knowledge base of 64 passages | Prompts, database, secrets, limits |

`scripts__*.js` files were served unminified, so their original names and comments are intact. `ChatDock.js`, `HeroSection.js`, `WorkSection.js` and `workstation3d.js` were minified; the short names below are the minified ones.

## File map

| Readable file | Lines | Loaded on | Job |
|---|---:|---|---|
| [`scripts__theme-init.js`](./source-code/readable/scripts__theme-init.js) | 1,505 | All pages, blocking | Theme, motion, sound, settings |
| [`scripts__init-motion.js`](./source-code/readable/scripts__init-motion.js) | 313 | All pages | Scrolling, navigation, reveals |
| [`scripts__copy-email.js`](./source-code/readable/scripts__copy-email.js) | 29 | All pages | Copy email |
| [`HeroSection.js`](./source-code/readable/HeroSection.js) | 2,915 | Home | 3D engine and intro |
| [`workstation3d.js`](./source-code/readable/workstation3d.js) | 674 | Home, on demand | 3D desk scene data |
| [`ChatDock.js`](./source-code/readable/ChatDock.js) | 920 | Home | Echo chat |
| [`scripts__work-plates.js`](./source-code/readable/scripts__work-plates.js) | 45 | Home | Project tabs |
| [`WorkSection.js`](./source-code/readable/WorkSection.js) | 291 | Home, case studies | Image viewer |
| [`case-study-toc.js`](./source-code/readable/case-study-toc.js) | 22 | Case studies | Contents highlighting |
| [`vendor__lenis.mjs`](./source-code/readable/vendor__lenis.mjs) | 1,340 | When motion is on | Third-party smooth scroll |
| [`site.css`](./source-code/readable/site.css) | 3,729 | All pages | All styles |

## How the files talk to each other

There is no framework or shared store. Files use browser events, global objects and `data-` attributes.

| Event | Sent by | Used by |
|---|---|---|
| `studio:theme-change` | theme-init | 3D scene |
| `studio:motion-change` | theme-init | Chat, scrolling, 3D scene |
| `studio:sound-change` | theme-init | Hero |
| `studio:chat-active-change` | ChatDock | Hero, 3D scene |

| Global | Purpose |
|---|---|
| `__STUDIO_THEME__`, `__STUDIO_MOTION__`, `__STUDIO_SOUND__` | Read or change a setting |
| `__STUDIO_AUDIO__` | Play the key sound |
| `__STUDIO_LENIS__`, `__STUDIO_SCROLL_TO__` | Scrolling |
| `__KB_CTRL__` | Control the 3D keyboard |

| Attribute | Values |
|---|---|
| `html[data-theme]` | `light`, `dark` |
| `html[data-motion]` | `full`, `reduced` |
| `html[data-intro-mode]` | `pending`, `assembly`, `typing`, `settling`, `settled` |
| `#assistant[data-stream-state]` | `idle`, `retrieving`, `generating`, `error` |
| `#kb-stage[data-kb-state]` | `initializing`, `ready`, `morphing`, `fallback`, `hidden` |

---

## 1. `scripts__theme-init.js`

Runs in the page head, before anything is drawn, so saved settings apply without a flash.

| Lines | Function | What it does |
|---|---|---|
| 36 | `ensureAudioNodesFromGesture` | Creates audio only after a user action, as browsers require |
| 86 | `playKeySound` | Triangle wave plus filtered noise; Enter is deeper |
| 131 | `buildOceanSwellDataUrl` | Draws the ripple distortion map on a canvas |
| 201 | `cruiseWaveEase` | Keeps the wave at a steady speed |
| 253 | `makeCurtainRetreatClip` | Cuts the growing wavy hole |
| 399 | `createOldThemeCurtain` | Clones the page in the old theme, including the 3D canvas |
| 552 | `resolveInitialTheme` | Saved choice first, then system preference |
| 664 | `applyTheme` | Sets attributes, browser colour, artwork and labels |
| 819 | `syncActiveWaveLayout` | Keeps the clone aligned while scrolling |
| 969 | `toggleThemeWithWave` | Picks wave, reversal, View Transition or instant switch |
| 1381 | `wireUi` | Connects buttons, Escape and system-setting changes |

Between lines 969 and 1296 the script also decides whether to play the intro, with a 5.2-second safety timer in case the 3D code never loads.

## 2. `scripts__init-motion.js`

| Lines | Function | What it does |
|---|---|---|
| 30 | `setNavHidden` | Hides the nav unless settings are open or focus is inside |
| 46 | `syncContextualMobileNav` | Swaps Work and Overview on mobile |
| 99 | `syncActiveNav` | Highlights the current section |
| 122 | `syncScrollVars` | Tracks direction; hides after 18 px down, shows after 12 px up |
| 163 | `smoothScrollToAnchor` | Scrolls with header offset, moves focus, updates URL |
| 251 | `new Lenis` | Smooth scrolling, skipped for reduced motion |
| 294 | `IntersectionObserver` | Reveals sections as they enter view |

If Lenis fails to load, native scrolling continues to work.

## 3. `ChatDock.js`

| Lines | Name | What it does |
|---|---|---|
| 8 | `pe` | API address, `/api/chat` by default |
| 44 | `T` | Sets the chat state |
| 52 | `D` | Opens or closes chat mode |
| 87 | `I` | Link check: allows same-site paths and `http(s)` only |
| 116 | `F` | Browser-side replies for greetings and similar |
| 219 | `R` | Browser-side search of `/search-index.json` |
| 318 | `Ce` | Label and colour per reply mode |
| 346, 403 | `P`, `ye` | Safe Markdown: bold, code, links, lists, headings |
| 374 | `me` | Cleans file paths and ids out of answers |
| 507 | `J` | Draws the full reply |
| 695 | `V` | Stops a request |
| 722 | `N` | Sends a question |
| 827 | `_e` | Adjusts for the mobile on-screen keyboard |

**The send sequence (`N`, line 722)**

```text
check length and busy state
 -> open chat, add user message and placeholder
 -> start 15 s timer
 -> offline?  fixed reply, else local search
 -> online?   POST { query, last 4 history messages }
      429       -> rate-limited card with countdown
      404 / 5xx -> fixed reply, else local search
      other 4xx -> error message
      200       -> server reply
 -> save to history only if mode is "grounded"
 -> draw the reply
```

The fixed replies in `F` are only used when the server cannot be reached. Normally the server answers greetings itself.

**Local search scoring (`R`, line 219):** removes common words, then gives 2 points per word found and 1 point for a near match on words of five or more letters. The top three passages are shown.

**Bug at line 885:** Reset asks for confirmation only if `history` or the input box has content. Greetings and excerpt replies are never saved to history, so Reset wipes a visible conversation without asking.

## 4. `HeroSection.js`

| Lines | Name | What it does |
|---|---|---|
| 227 | `Po` | Lays out the 75% keyboard |
| 390 | `Do` | Draws key legends into one texture |
| 456, 563 | `Io`, `No` | Build keycap and rounded-box shapes |
| 777 | `qn` | Main 3D engine |
| 824 to 1116 | Shaders | Keyboard, desk scene and shadow programs |
| 1541 | `Wa` | Idle light wave, every 15 s |
| 1683 | `Aa` | Draws one frame |
| 2293 | `Zn` | Intro script: which key, letter and moment |
| 2379 | `pe` | Ends or skips the intro |
| 2428 | `ja` | Mobile intro |
| 2515 | `Qn` | Desktop intro |
| 2734 | `xt` | Switches to the still image |
| 2753 | `eo` | Starts the mobile keyboard |
| 2806 | `ln` | Starts the desktop scene |

**Performance techniques**
- All keys are drawn in one instanced call.
- Shadows are rendered once into a 2048×2048 map.
- Drawing happens only when something changes.
- Resolution drops if average frame time exceeds about 21 ms.
- Setup is split across short tasks so the page stays responsive.
- Everything is released on mobile once the intro ends.

## 5. `workstation3d.js`

| Lines | Name | What it does |
|---|---|---|
| 218 | `H` | Reads and validates the model file |
| 264 | `nt` | Tries the `.gz` file, then the raw `.bin` |
| 309 | `K` | Builds the chair base, monitor, mouse and tower in code |
| 535 | `gt` | Draws the tower grille |
| 554 | `wt` | Draws the mini chat on the 3D monitor |

**Model format (`EKV3`)**

```text
bytes 0-3    "EKV3"
bytes 4-7    version (1)
bytes 8-11   mesh count (3)
from 16      one 16-byte record per mesh: vertices, indices, two offsets
then         positions, normals (32-bit float), indices (16-bit)
```

The three meshes are the figure, desk and chair shell. Positions and normals are full 32-bit floats, which is why the file is large; 16-bit values would roughly halve the vertex data.

## 6. `WorkSection.js` and `scripts__work-plates.js`

- Tabs support the arrow keys, Home and End.
- The viewer (`j`) is a native `<dialog>` created on page load.
- `B` (line 99) copies the diagram or picks the artwork for the current theme. Copied SVG ids are renamed to avoid clashes.
- `p` (line 67) limits zoom to 100% to 350%.
- `G` (line 164) opens the viewer, locks page scroll and focuses Close.
- `q` (line 70) closes it and restores focus.

## 7. `site.css`

| Lines | Section |
|---|---|
| 1 to 14 | Fonts |
| 15 to 98 | Light theme values |
| 99 onward | Dark theme values |
| 287 | Navigation |
| 561 | Footer |
| 812 | Hero |
| 1358 | Short landscape phones |
| 1534, 1579 | Desktop chat layout |
| 2389 | Project cards |
| 2532 | Case studies |
| 2752 | Image viewer |
| 3187 | Capability cards |
| 3487 | Resume |
| 3705 | Print |

## Code quality observations

**Good**
- Nearly every feature has a fallback.
- Chat replies never pass through `innerHTML`.
- Animations, observers and 3D resources are cleaned up.

**Could improve**
- `theme-init.js` is 55 KB and blocks rendering, though only a small part is needed before first paint.
- The sound code exists in both `theme-init.js` and `HeroSection.js`.
- On case studies, the contents script is placed after `</html>`. Browsers tolerate it, but it is invalid HTML.
- Most scripts are served with one-hour caching although their URLs already carry version hashes.
