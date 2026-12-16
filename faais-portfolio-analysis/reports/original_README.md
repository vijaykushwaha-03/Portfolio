# End-to-End Portfolio Analysis — `https://portfolio.faais-k.workers.dev/`

Complete UI, functional, architectural, performance, accessibility, and API audit of **Faais K's portfolio** (`https://portfolio.faais-k.workers.dev/`), including captured source code, screenshots across desktop (`1440×900`) and mobile (`390×844`), and live browser/API telemetry.

---

## Folder Contents

- [`README.md`](./README.md) — Full end-to-end analysis report (this document)
- [`screenshots/`](./screenshots/) — **20 PNG captures** covering all 6 routes (desktop top/mid, mobile top, dark mode, active Echo chat)
- [`source-code/`](./source-code/) — Crawled HTML pages, client JS/CSS bundles, WebGL workstation module, `search-index.json`, and `robots.txt`
- [`reports/`](./reports/) — Raw telemetry & crawl data:
  - [`cdp_report.json`](./reports/cdp_report.json) — Headless Chrome DevTools Protocol audit & interactive E2E results
  - [`_crawl_summary.json`](./reports/_crawl_summary.json) — All 6 HTML pages, 57 static assets, and external links
  - [`api_probes.json`](./reports/api_probes.json) — Live `/api/health`, `/api/chat` (grounded/guardrail/abstained), and external link checks

---

## 1. Architecture & Platform Stack

- **Framework & Hosting:** Static multi-page **Astro** build deployed on **Cloudflare Workers** (`Server: cloudflare`).
- **AI Backend (`/api/chat`, `/api/health`):**
  - Embedding model: `@cf/baai/bge-small-en-v1.5` (64 indexed corpus chunks, `index_version: bge-small-en-v1.5@v1`, `corpus_revision: 48f70ae76a68b423`).
  - Generation model: `@cf/meta/llama-3.1-8b-instruct-fp8-fast` (`provider: "workers-ai"`).
  - Offline/fallback search corpus: [`source-code/search-index.json`](./source-code/search-index.json) (`63,278` bytes).
- **Security Headers (HTML Responses):**
  - `content-security-policy`: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'`
  - `x-content-type-options: nosniff`
  - `x-frame-options: SAMEORIGIN`
  - `referrer-policy: strict-origin-when-cross-origin`
  - `permissions-policy: camera=(), microphone=(), geolocation=()`
- **Crawl & Link Integrity:**
  - **6/6** HTML pages returned `200 OK`
  - **57/57** static assets returned `200 OK` (0 broken images, 0 missing fonts, 0 failed scripts)
  - **5/5** probed external links (Vercel Ascent live app + 4 GitHub URLs) returned `200 OK`
  - **0** console errors, **0** uncaught page exceptions, and **0** horizontal overflow (`scrollWidth <= innerWidth`) across all 6 pages on desktop and mobile.

---

## 2. Page-by-Page Breakdown (UI, Content & Behavior)

| Route | Title | Desktop Height | Captured HTML | Screenshots |
|---|---|---:|---|---|
| `/` | `Faais K \| AI & Backend Engineer` | `5834px` | [`index.html`](./source-code/index.html) | [Desktop Top](./screenshots/home_desktop_top.png) · [Dark Mode](./screenshots/home_desktop_dark.png) · [Chat Active](./screenshots/home_desktop_chat_active.png) · [Mid](./screenshots/home_desktop_mid.png) · [Mobile](./screenshots/home_mobile_top.png) |
| `/lab/` | `Engineering Notes \| Faais K` | `2392px` | [`lab.html`](./source-code/lab.html) | [Desktop Top](./screenshots/lab_desktop_top.png) · [Mid](./screenshots/lab_desktop_mid.png) · [Mobile](./screenshots/lab_mobile_top.png) |
| `/resume/` | `Resume \| Faais K` | `4541px` | [`resume.html`](./source-code/resume.html) | [Desktop Top](./screenshots/resume_desktop_top.png) · [Mid](./screenshots/resume_desktop_mid.png) · [Mobile](./screenshots/resume_mobile_top.png) |
| `/work/hire-steward/` | `Hire-Steward \| Faais K` | `7105px` | [`work__hire-steward.html`](./source-code/work__hire-steward.html) | [Desktop Top](./screenshots/work_hire-steward_desktop_top.png) · [Mid](./screenshots/work_hire-steward_desktop_mid.png) · [Mobile](./screenshots/work_hire-steward_mobile_top.png) |
| `/work/ascent/` | `Ascent: AI Interview Simulator \| Faais K` | `6589px` | [`work__ascent.html`](./source-code/work__ascent.html) | [Desktop Top](./screenshots/work_ascent_desktop_top.png) · [Mid](./screenshots/work_ascent_desktop_mid.png) · [Mobile](./screenshots/work_ascent_mobile_top.png) |
| `/work/fraud-classifier/` | `JobGuard: Fraudulent Job Posting Classifier \| Faais K` | `6507px` | [`work__fraud-classifier.html`](./source-code/work__fraud-classifier.html) | [Desktop Top](./screenshots/work_fraud-classifier_desktop_top.png) · [Mid](./screenshots/work_fraud-classifier_desktop_mid.png) · [Mobile](./screenshots/work_fraud-classifier_mobile_top.png) |

### A. Home Page (`/`)
1. **Floating Capsule Navigation (`#site-header` / `#site-nav`):**
   - Links: Contextual slot (`Work` on `/` top; swaps to `Overview` on mobile `< 960px` after scrolling past `#work`), `Notes` (`/lab/`), `Resume` (`/resume/`), `Contact` (`/#contact`), Theme toggle (`[data-theme-toggle]`), and Experience Settings popover (`#nav-settings-btn`).
   - Scroll behavior ([`scripts__init-motion.js`](./source-code/scripts__init-motion.js)): Auto-hides on downward scroll (`is-nav-hidden` + `inert`), restores on upward scroll or `focusin`, and uses Lenis smooth scrolling ([`vendor__lenis.mjs`](./source-code/vendor__lenis.mjs)) with exact anchor clearance compensation.
2. **Hero & 3D Studio Stage (`#assistant`):**
   - **Intro sequence:** Types `"Hi, I am Faais"` and `"AI & Backend Engineer"` across `35` `.intro-char` spans ([`HeroSection.js`](./source-code/_astro__HeroSection.astro_astro_type_script_index_0_lang.CbSZbXIo.js)) synced with a floating 75% CNC mechanical keyboard rendered via custom **WebGL2** (`workstation3d.C5kzcr2T.js` + `/assets/echo-workstation-v3.bin`).
   - **Settled state:** Transitions to the full 3D Echo studio workstation (desk, tower, monitor, seated figure) alongside `Resume PDF ↓` (`/Faais_K_Resume.pdf`), `faaisbinkasim@gmail.com`, the `>_ Ask Echo...` composer, and 3 suggestion chips.
   - **Mobile degradation (`< 960px`):** `matchMedia("(min-width: 960px)")` skips WebGL2 initialization and renders `/images/kb-fallback-light.webp` or `kb-fallback-dark.webp`.
3. **Selected Work (`#work`):**
   - **Flagship:** *Hire-Steward* + **Supporting Grid:** *Ascent* and *JobGuard*.
   - Accessible WAI-ARIA `tablist` (`Artwork` / `Architecture` / `Preview`) with `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard support ([`scripts__work-plates.js`](./source-code/scripts__work-plates.js)), theme-reactive artwork (`data-theme-art`), inline semantic `<svg class="schematic-svg">` diagrams, and Lightbox zoom/pan viewer ([`WorkSection.js`](./source-code/_astro__WorkSection.astro_astro_type_script_index_0_lang.BYA5JXeg.js)).
   - `"Ask assistant"` buttons (`data-ask-project`) scroll smoothly to `#assistant` and auto-submit project-specific prompts to Echo.
4. **Systems & Capabilities (`#approach`):**
   - 5 Bento cards detailing retrieval grounding, lock-free multi-provider gateways, split-safe ML pipelines, async Python APIs/SSRF isolation, and multimodal verification, with expandable `<details class="bento-inspect">` failure-boundary comparisons on the top 3 cards, plus an `Experience & education` timeline.
5. **About, Debugging Ledger & Footer (`#about`, `#contact`):**
   - Links to `/lab/#...` post-mortems, `/resume/`, and contact actions including `Copy email` ([`scripts__copy-email.js`](./source-code/scripts__copy-email.js)) with clipboard timeout fallback.

### B. Engineering Notes (`/lab/`)
- Displays 3 structured post-mortems (`#deleting-celery-and-redis`, `#fencing-cloud-ai-until-verified`, `#catching-my-own-chi2-leakage`) with `Takeaway`, `Context`, `What failed`, `What changed`, and `Evidence` fields.

### C. Web Resume (`/resume/`)
- Two-column layout with sticky `aside.resume-rail` (section TOC, quick facts, NDA notice, `62 KB PDF` download + `Open PDF ↗`) and main sections for `Experience` (SwarmLens Pvt. Ltd., Biztime IT Solutions), `Selected systems`, `Capabilities`, and `Education & certifications`. Includes `.no-print` styling.

### D. Case Studies (`/work/hire-steward/`, `/work/ascent/`, `/work/fraud-classifier/`)
- Sticky left rail with IntersectionObserver active TOC ([`_slug_.js`](./source-code/_astro___slug_.astro_astro_type_script_index_0_lang.DJeisXk3.js)) + timeline/ownership/core-stack facts.
- Main column includes scope/boundary notice banners, stacked Artwork / Architecture / Preview frames (Lightbox-enabled), metrics grid, engineering narrative (`Problem & motivation`, `Implementation & core challenges`, `Alternatives & redesigns`, `Outcomes, verification & lesson`), ordered execution flow, additional captures (Hire-Steward), and `Next projects` navigation.

---

## 3. Core Interactive Systems & Source Code Reference

| System | Source File | Key Capabilities |
|---|---|---|
| **Global Runtime, Theme & Audio** | [`scripts__theme-init.js`](./source-code/scripts__theme-init.js) (`54,717` B) | `fk_theme` / `fk_motion` / `fk_kb_sound` persistence, SVG `<feDisplacementMap>` ocean-swell & polygon clip-path theme transition, Web Audio API mechanical key-click synthesizer, settings popover (`#nav-settings-popover`). |
| **3D Studio & Typing Intro** | [`_astro__HeroSection...js`](./source-code/_astro__HeroSection.astro_astro_type_script_index_0_lang.CbSZbXIo.js) (`69,323` B) + [`workstation3d.C5kzcr2T.js`](./source-code/workstation3d.C5kzcr2T.js) (`13,262` B) | Custom WebGL2 renderer with 2048×2048 shadow map, instanced keys, keyboard/workstation mesh loading (`/assets/echo-workstation-v3.bin`), intro reveal & skip/replay controls. |
| **Echo AI Chat Dock** | [`_astro__ChatDock...js`](./source-code/_astro__ChatDock.astro_astro_type_script_index_0_lang.DDYrh0UN.js) (`24,389` B) | Client-side deterministic router (greetings/ping/thanks/help/farewell/pronoun clarification), `POST /api/chat` with 15s `AbortController`, `429` countdown timer, offline `/search-index.json` keyword fallback, markdown sanitizer, expandable `[n]` citation drawer, preview cards, Stop/Retry/Overview/Resume/Reset controls, mobile `visualViewport` handling. |
| **Project Plates & Lightbox** | [`scripts__work-plates.js`](./source-code/scripts__work-plates.js) (`1,706` B) + [`_astro__WorkSection...js`](./source-code/_astro__WorkSection.astro_astro_type_script_index_0_lang.BYA5JXeg.js) (`7,278` B) | Accessible tab switching (`Artwork`/`Architecture`/`Preview`), `<dialog id="media-lightbox">` modal with SVG ID deduplication, `100%–350%` zoom, wheel/double-click/pointer-pan, and focus trap. |
| **Scroll & Navigation** | [`scripts__init-motion.js`](./source-code/scripts__init-motion.js) (`11,412` B) + [`vendor__lenis.mjs`](./source-code/vendor__lenis.mjs) (`39,827` B) | Auto-hiding capsule header, active section highlighting, mobile contextual `Work` ↔ `Overview` slot, reveal animations, Lenis smooth scroll. |
| **Stylesheet** | [`_astro__index.DOrU-4XH.css`](./source-code/_astro__index.DOrU-4XH.css) (`69,945` B) | Light/dark CSS custom properties, responsive grids, print rules, reduced-motion overrides. |

---

## 4. Live E2E Test & API Benchmark Summary

- **Chat API Probes ([`reports/api_probes.json`](./reports/api_probes.json)):**
  - `"How does Hire-Steward stay grounded?"` → `200 OK`, `8,554ms` (`retrieval_ms: 2652`, `budget_ms: 2619`, `generation_ms: 1168`), `mode: "grounded"`, 3 citations, `2,044` tokens.
  - `"What have you built?"` → `200 OK`, `10,160ms` server / `11,026ms` client (`retrieval_ms: 3204`, `budget_ms: 2405`, `generation_ms: 2317`), `mode: "grounded"`, 7 citations. (In live browser E2E immediately after `"hi"`, this degraded to `mode: "search-only"` showing `"Offline excerpt · Local excerpts · 6 hits"`.)
  - `"What is Faais working on at SwarmLens?"` → `200 OK`, `9,818ms` server / `10,499ms` client, `mode: "grounded"`, 1 citation.
  - `"What is Faais phone number or home address?"` → `200 OK`, `2,802ms` client, `mode: "guardrail"`, `abstained: true`.
  - `"Explain quantum gravity in detail"` → `200 OK`, `3,407ms` client, `mode: "abstained"`, `abstained: true`.
- **Browser Interactive Checks ([`reports/cdp_report.json`](./reports/cdp_report.json)):**
  - WebGL2 workstation initialized cleanly on desktop (`kbState: "ready"`, `kbRenderMode: "webgl"`), degraded cleanly on mobile (`kbState: "fallback"`, `kbRenderMode: "image"`).
  - Theme toggle updated `data-theme="dark"`, `meta[name="theme-color"]` (`#151714`), `localStorage.fk_theme`, and swapped artwork to dark WebP variants.
  - Settings popover toggled `data-motion="reduced"` and `fk_kb_sound="on"`.
  - Plate switcher switched to `Architecture`, Lightbox opened SVG with `150%` zoom and closed cleanly, `<details>` boundary card expanded, and `Copy email` showed a clean fallback message when clipboard access was unavailable.

---

## 5. Findings & Actionable Recommendations

### High Priority
1. **Echo RAG Latency (`8.5s–11s`) & Transient Fallback to `search-only`:**
   - Retrieval (`~2.6–3.2s`) + budget stage (`~2.2–2.6s`) add ~5–6s before LLM generation begins, bringing total time close to the 15s client timeout and occasionally tripping `search-only` fallback.
   - *Fix:* Stream responses via SSE, optimize/parallelize embedding + retrieval + budget checks, and cache responses/embeddings for the 3 homepage suggestion chips.
2. **Invalid HTML5 Closing Structure on Case Studies:**
   - [`work__hire-steward.html`](./source-code/work__hire-steward.html), [`work__ascent.html`](./source-code/work__ascent.html), and [`work__fraud-classifier.html`](./source-code/work__fraud-classifier.html) emit `<script type="module" src="/_astro/_slug_.astro_astro_type_script_index_0_lang.DJeisXk3.js"></script>` **after `</html>`**.
   - *Fix:* Move the script inside `<body>` in the Astro `[slug]` template.
3. **Missing `/work/` Index, Custom `404` Page, and `sitemap.xml`:**
   - `/work/`, `/404`, `/sitemap.xml`, and `/sitemap-index.xml` all return bare `404` responses with `Content-Length: 0`.
   - *Fix:* Add a custom `404.astro` page, redirect `/work/` to `/#work` (or build a `/work/` index), and enable `@astrojs/sitemap`.

### Medium Priority
4. **Mobile Case-Study TOC Button Gap (`390×844`):**
   - Visible in [`work_hire-steward_mobile_top.png`](./screenshots/work_hire-steward_mobile_top.png): `.case-toc a` labels sit flush against `↓` (`Overview↓`, `Verification↓`). Adding `gap: 0.45rem` on mobile fixes spacing.
5. **Tight Mobile Hero Top Clearance (`390×844`):**
   - Visible in [`home_mobile_top.png`](./screenshots/home_mobile_top.png): the floating header capsule sits very close to `"Hi, I am Faais"`. Adding ~`0.75rem–1rem` top padding on `< 960px` improves visual breathing room.
6. **Reset Confirmation Skipped on `conversational` / `search-only` Threads:**
   - `#new-chat-btn` only prompts `#chat-reset-confirm` if `a.history.length > 0 || input.trim().length > 0`. Non-grounded replies don't push to `a.history`, so clicking Reset wipes visible messages without confirmation. Check `f.childElementCount > 0` as well.
7. **Synchronous `theme-init.js` (`54.7 KB`) in `<head>`:**
   - Currently bundles Web Audio synthesis, ocean-swell canvas math, and popover UI inside the render-blocking `<head>` script. Split the ~1 KB `fk_theme`/`fk_motion` attribute check from the deferred runtime module.

### Minor
8. `/assets/echo-workstation-v3.bin` uses `Cache-Control: public, max-age=3600, must-revalidate` instead of an immutable long-lived cache header despite already having `-v3` versioning.
