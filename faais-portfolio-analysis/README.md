# Faais K Portfolio: Complete Analysis

- **Site:** https://portfolio.faais-k.workers.dev/
- **Analysed:** 16 December 2026, from public access only
- **Covers:** every linked page, UI behaviour, frontend code, chat API, backend design, issues found
- **Combines:** two separate test runs from the same day. Where they disagreed, the saved evidence was checked and the result is noted.

## What is in this folder

| Item | Contents |
|---|---|
| [`README.md`](./README.md) | This report |
| [`SOURCE_CODE_GUIDE.md`](./SOURCE_CODE_GUIDE.md) | How each code file works, with line numbers |
| [`content/PAGE_CONTENT.md`](./content/PAGE_CONTENT.md) | Text of all six pages |
| [`content/KNOWLEDGE_BASE.md`](./content/KNOWLEDGE_BASE.md) | All 64 passages Echo can cite |
| [`source-code/`](./source-code/) | Files exactly as served |
| [`source-code/readable/`](./source-code/readable/) | The same code, formatted for reading |
| [`source-code/static/`](./source-code/static/) | Images, fonts, icons, 3D model, resume PDF |
| [`screenshots/`](./screenshots/) | Viewport captures; whole pages in [`full-page/`](./screenshots/full-page/) |
| [`reports/`](./reports/) | Raw test data, file checksums, original README |

> The code, images and resume belong to Faais K. Keep this folder private unless they agree to sharing it.

## How to read this

The site's source code is not in a public repository, so evidence comes in three grades:

| Label | Meaning |
|---|---|
| **Confirmed** | Seen in served code, HTTP responses, or a real browser run |
| **Stated** | The site says so about itself; not independently checked |
| **Inferred** | My reading of the evidence; server code would be needed to prove it |

Anything unlabelled is confirmed. Project claims (test counts, accuracy figures) are always **stated**; I did not run those projects.

---

## 1. Summary

A static Astro site on Cloudflare Workers, with one dynamic feature: **Echo**, a chat assistant that answers questions about Faais from a fixed set of 64 text passages and cites its sources.

**Strongest parts**
- Echo degrades in layers: AI answer, then server-side excerpts, then browser-side search.
- The hero is a hand-written WebGL2 scene with no 3D library, and falls back to a still image.
- Keyboard, screen-reader and reduced-motion support is thorough.
- Project pages say plainly what is built and what is simulated.

**Main problems**
1. Echo is inconsistent: the same question gave a full AI answer in one test and only excerpts in others, taking from 2.4 to 12.5 seconds.
2. Link previews have no image, because `og:image` is missing on every page.
3. The 3D model is 2.5 MB, about 90% of the desktop home page download.
4. Unknown URLs show the browser's blank error page.
5. The resume PDF leaves out Hire-Steward, the site's flagship project.

---

## 2. Architecture

```text
Browser
 |-- HTML / CSS / JS / images / 3D model --> Cloudflare static assets (Astro build)
 |-- GET  /search-index.json --------------> 64 passages, for browser-side fallback
 |-- GET  /api/health ---------------------> service status
 '-- POST /api/chat -----------------------> Worker
                                              |-- fixed replies (greetings etc.)
                                              |-- D1 full-text search       \ merged
                                              |-- Workers AI embeddings     / by RRF
                                              |-- Groq: writes the answer
                                              |-- Workers AI: backup model
                                              '-- excerpts only, if AI fails
```

| Layer | Technology | Evidence |
|---|---|---|
| Framework | Astro + TypeScript | `/_astro/` files confirmed; TypeScript stated |
| Hosting | Cloudflare Workers | Confirmed |
| Styling | One hand-written 70 KB CSS file with variables | Confirmed |
| UI framework | None; plain JavaScript | Confirmed |
| Smooth scroll | Lenis, self-hosted | Confirmed |
| 3D | Raw WebGL2, custom shaders, custom `EKV3` model format | Confirmed |
| Sound | Web Audio, generated in code; no audio files | Confirmed |
| Database | Cloudflare D1 full-text search | Stated; API reports `d1-hybrid-search` |
| Embeddings | `@cf/baai/bge-small-en-v1.5` | Reported by `/api/health` |
| Language model | Groq, with Workers AI as backup | Stated. All AI answers captured came from Workers AI, `@cf/meta/llama-3.1-8b-instruct-fp8-fast` |

---

## 3. Routes

| Route | Result | Purpose |
|---|---|---|
| `/` | 200 | Home and chat |
| `/lab/` | 200 | Engineering notes |
| `/resume/` | 200 | Web resume |
| `/work/hire-steward/` | 200 | Case study |
| `/work/ascent/` | 200 | Case study |
| `/work/fraud-classifier/` | 200 | JobGuard case study |
| `/Faais_K_Resume.pdf` | 200 | One-page resume, 62 KB |
| `/search-index.json` | 200 | Chat knowledge base |
| `/api/chat` | POST | Chat |
| `/api/health` | 200 | Status |
| `/robots.txt` | 200 | Allows everything |
| `/sitemap.xml`, `/manifest.json`, `/work/` | 404 | Not present |

URLs without the trailing slash redirect (307) to the version with it.

---

## 4. Shared UI

### 4.1 Design system

| Token | Light | Dark |
|---|---|---|
| Background | `#f4f2ec` warm paper | `#151714` near-black |
| Text | `#171a16` | `#f2efe7` |
| Accent | `#435634` moss green | `#d5b26e` brass |

- **Fonts:** Space Grotesk for headings, Manrope for body, both self-hosted. Georgia italic is used for the name; Cascadia Mono (a system font) for labels.
- **Layout:** 1240 px maximum width; 8, 14 and 20 px corner radii; pill-shaped navigation.
- **Main breakpoint:** 960 px. Smaller adjustments at 940, 900, 720, 600 and 359 px, plus a rule for short landscape phones and print styles.

### 4.2 Navigation

A floating capsule: Work, Notes, Resume, Contact, theme toggle, settings. Inner pages add Overview.

- Hides after about 18 px of downward scroll and returns after about 12 px upward.
- Stays visible near the top, while settings are open, or while focus is inside it.
- Highlights the current section on the home page. "Approach" counts as Work, and "About" counts as Notes.
- On mobile, "Work" turns into "Overview" once you scroll past the hero.
- Anchor links scroll smoothly, offset for the header, move keyboard focus and update the URL.

### 4.3 Theme switch

1. A render-blocking script in the page head (`theme-init.js`) sets the theme before first paint, so there is no flash. It uses the saved choice, then the system setting.
2. On toggle, the page is cloned as a "curtain" in the old theme.
3. The curtain is cut away in a wavy circle from the button, with an SVG distortion along the edge. This takes about 1.5 s on desktop and 1.2 s on mobile.
4. Clicking again mid-wave reverses it.
5. With reduced motion, the theme simply switches. If the curtain cannot be built, it uses the View Transitions API.

Artwork has separate light and dark versions that swap with the theme.

### 4.4 Settings popover

- **Decorative motion:** on or off.
- **Key sound:** off by default; plays a synthesised click while typing.
- **Replay keyboard intro.**
- Escape closes it and returns focus to the button.

### 4.5 Image viewer

Opens from any project visual.

- Zoom from 100% to 350% by buttons, mouse wheel, double-click, or `+` `-` `0`; drag to pan.
- Left and right arrows switch between Artwork, Architecture and Preview.
- Traps focus, closes on Escape and restores focus afterwards.
- Architecture diagrams are live SVG, so they stay sharp when zoomed.

### 4.6 Footer

Email link, copy button, GitHub, LinkedIn, resume page and PDF download. Email links open **Gmail compose** in a new tab rather than the visitor's default mail app. There is no contact form.

### 4.7 Browser storage

| Key | Storage | Purpose |
|---|---|---|
| `fk_theme` | local | Light or dark |
| `fk_motion` | local | Full or reduced |
| `fk_kb_sound` | local | Sound on or off |
| `fk_intro_seen` | session | Skip the intro on return |

No analytics scripts or cookies were seen. Chat history lives in memory and is lost on reload.

---

## 5. Home page, section by section

### 5.1 Intro animation

Plays once per browser session.

1. 3D keys fly in and assemble into a 75% keyboard.
2. The keyboard "types" *Hi, I am Faais* and the job title, pressing the matching key for each letter.
3. **Desktop:** the keyboard shrinks into a full 3D desk scene. **Mobile:** it fades into a still image and the 3D context is released.

Desktop takes about 4 s; mobile about 2 s. It can be skipped by button, scroll, click, or Escape/Space/Enter.

It does not play with reduced motion, without WebGL2, on short landscape phones, on back/forward navigation, when arriving from an inner page, or on a link to a section.

### 5.2 Hero

- Name, role, location, resume PDF and email links.
- Chat box and three suggested questions.
- 3D scene: a seated figure, desk, tower, monitor and keyboard.

The scene reacts to the visitor. Typing presses the matching 3D keys and moves the figure's arms, and the monitor shows the chat state. A light wave crosses the keys every 15 s when idle. Rendering stops when the tab is hidden or the hero is off-screen, and resolution drops if frames are slow.

### 5.3 Selected work

Three cards, each with Artwork, Architecture and Preview tabs.

| Project | Description | Links |
|---|---|---|
| **Hire-Steward** (flagship) | Local-first AI job search workbench | Case study, GitHub |
| **Ascent** | AI interview simulator with speech and posture | Case study, live app, GitHub |
| **JobGuard** | Fake job posting classifier | Case study, GitHub |

**Ask assistant** scrolls to the top and sends a prepared question to Echo.

### 5.4 Approach

"Systems built to be inspected": five capability cards. Three expand to show a naive approach, the guarded approach and the result. Below them is a timeline:

| Period | Role or course |
|---|---|
| May 2026 to present | AI Intern, SwarmLens (remote) |
| Jul 2024 to Feb 2025 | Software Engineer Intern (MEAN), Biztime IT Solutions |
| Jun 2025 to Jan 2026 | Advanced Diploma in AI & ML, 91.1% |
| Sep 2022 to May 2025 | B.Sc. Computer Science, Calicut University |

### 5.5 About and notes

A short personal statement, then links to the three engineering notes.

---

## 6. Inner pages

### 6.1 Notes (`/lab/`)

Three post-mortems, each structured as Takeaway, Context, What failed, What changed, Evidence.

| Note | Lesson |
|---|---|
| Deleting Celery and Redis an hour after adding them | Match infrastructure to the container you actually run |
| Fencing cloud AI behind fixed rules | The workflow should still work with AI switched off |
| What a high F1 score hid | Audit helper code as strictly as the model |

### 6.2 Resume (`/resume/`)

A sticky side rail with section links and key facts, beside Experience, Selected systems, Capabilities, and Education & certifications. The PDF can be downloaded or opened.

### 6.3 Case studies (`/work/...`)

All three use one template:

1. Title, status and an "Implemented vs. simulated" note
2. Sticky contents list that highlights the current section
3. Artwork, architecture diagram and app screenshot
4. Summary and verification figures
5. Problem, implementation, alternatives, outcomes and lesson
6. Request pipeline and stack
7. Next projects

#### Hire-Steward
- **Stack:** Python 3.12, FastAPI, SQLAlchemy, PostgreSQL 17, Redis Streams, ChromaDB, React 18, TypeScript
- **Flow:** local-only guard → document parsing → hybrid search → 100-point rubric and pay floor → human approval → simulator and encrypted backup
- **Stated results:** 1,327 offline tests; 82 frontend tests; 37/37 rubric cases
- **Stated limits:** hosted AI is off by default, applications go to a simulator, and auto-apply and Gmail sign-in are not built

#### Ascent
- **Stack:** FastAPI, React 19, MongoDB, faster-whisper, Sentence Transformers, Qwen2.5-7B, MediaPipe
- **Flow:** browser posture tracking → API → speech to text → scoring without holding the session lock → save
- **AI fallback:** Groq → Hugging Face (paused 300 s after 5 failures) → local 4-bit model → template
- **Stated limits:** tests use mocks, and some scoring routes bypass the gateway

#### JobGuard
- **Stack:** Python, scikit-learn, imbalanced-learn, TF-IDF, LinearSVC, Flask
- **Flow:** 17,880 postings → 80/20 split → oversample training data only → classify → risk bands
- **Stated results on 3,576 held-out rows:** 89.02% recall, 77.00% precision, 82.57% F1
- **Consistency check:** the published confusion matrix (3,357 / 46 / 19 / 154) does produce those figures
- **Stated defects:** explanation-layer leakage, and the web form sends job title where company name belongs

---

## 7. Echo, the chat assistant

### 7.1 What happens when you ask

1. Input needs at least 2 characters; the box stops at 600. Enter sends, Shift+Enter adds a line.
2. The layout changes to a chat panel beside the 3D scene. On mobile the scene is hidden.
3. The browser posts the question plus the last 4 history messages, with a 15-second timeout.
4. The full answer arrives as one JSON reply. **It is not streamed**; the "generating" state is brief and cosmetic.
5. The answer is built from text nodes rather than raw HTML, and links are checked, which protects against script injection.

Only successful AI answers are added to history, trimmed to 300 characters each.

### 7.2 Request and response

```http
POST /api/chat
Content-Type: application/json

{ "query": "What have you built?", "history": [{ "role": "user", "text": "..." }] }
```

| Field | Meaning |
|---|---|
| `mode` | Type of reply (see 7.3) |
| `provider` | What produced it |
| `answer`, `paragraphs` | Text, with citation ids per paragraph |
| `citations[]` | Passage id, title, heading, link, excerpt |
| `preview` | Project card with image |
| `role_fit` | Direct evidence, transferable skills, gaps |
| `followups[]` | Suggested next questions |
| `fallback_reason` | Why AI was not used |
| `model`, `usage` | Model name and token counts (AI answers only) |
| `telemetry` | Retrieval, budget, generation and total time (AI answers only) |
| `reason` | Why a question was refused, e.g. `privacy_nda_boundary` |

### 7.3 Reply modes

| Mode | When | What the visitor sees |
|---|---|---|
| `grounded` | AI answered with sources | Answer, source count, citations |
| `conversational` | Greeting, thanks, goodbye | Fixed reply |
| `clarification` | Vague question or "help" | Guidance |
| `search-only` | AI unavailable | Excerpt cards, "Retry live AI" |
| `abstained` | Nothing relevant found | "I don't have verified information..." |
| `guardrail` | Out of bounds | "Scope boundary" label |
| `rate-limited` | HTTP 429 | Countdown, local search, retry |
| `paused`, `cancelled`, `error` | Set by the browser | Retry options |

### 7.4 Fallback chain

```text
Groq -> Workers AI (daily budget) -> server excerpts -> browser search of /search-index.json
```

The order of the first two steps is stated by the site; no reply from Groq was captured. The last runs when offline, or when the API returns a 404 or 5xx; it scores simple keyword matches and shows the top 3.

### 7.5 Live test results

**AI answers**

| Question | Total | Retrieval | Budget check | Writing | Result |
|---|---:|---:|---:|---:|---|
| How does Hire-Steward stay grounded? | 8.6 s | 2.7 s | 2.6 s | 1.2 s | Answer, 3 sources |
| What have you built? | 2.4 s | 0.3 s | 0.1 s | 1.9 s | Answer, 5 sources |
| What is Faais working on at SwarmLens? | 2.0 s | 0.2 s | 0.1 s | 1.5 s | Answer, 1 source |

Times are the server's own figures; browser time was slightly longer.

**Fallbacks, refusals and errors**

| Test | Status | Time | Result |
|---|---|---:|---|
| "What have you built?" | 200 | 12.5 s | Excerpts; `malformed_json` |
| MongoDB follow-up | 200 | 5.9 s | Excerpts; `daily_fallback_budget_exhausted` |
| Role fit with Kubernetes | 200 | 4.6 s | Excerpts; same reason |
| "What have you built?" in the browser, after "Hi" | 200 | not recorded | Excerpts |
| Phone number or home address | 200 | 0.3 s | Refused as private |
| Quantum gravity | 200 | 0.7 s | Correctly abstained |
| Weather in Paris | 200 | 3.0 s | Correctly abstained |
| "Hi" | 200 | 0.8 s | Fixed greeting |
| 610 characters | 200 | 5.3 s | Accepted, then abstained |
| Broken JSON | 400 | 0.2 s | `Malformed JSON body.` |
| One character | 400 | 0.2 s | `Please enter a valid question.` |
| `GET` | 404 | 1.1 s | `Not found` |

**What this shows**
- Most of the variation is in retrieval and the budget check, not in writing the answer. Slow first requests that speed up later would fit a cold start, but that is **inferred**.
- AI answers still worked minutes after the API said its *daily* budget was exhausted. Either the message is misleading or the check sometimes fails. Only the server code can settle it.
- The AI answers were consistent with the excerpts they cited. This was a read-through of three answers, not a formal accuracy test.

**Corrections to the two original reports**
- The first version of this analysis said AI answers were unavailable. That was true of its own test, but not in general.
- The original README listed 10.2 s and 9.8 s for two questions. The saved log shows 2.4 s and 2.0 s, so the log's figures are used here. Its 8.6 s figure is confirmed.
- The original README said mobile skips 3D entirely. Mobile does run the 3D keyboard during the intro, then switches to an image.

### 7.6 Knowledge base

64 passages from 13 documents, built 15 December 2026:

| Topic | Passages |
|---|---|
| Hire-Steward | 8 |
| Technical skills | 7 |
| Ascent | 6 |
| JobGuard | 6 |
| Engineering approach | 6 |
| About | 5 |
| Education | 5 |
| Three engineering notes | 4 each |
| Availability and contact | 3 |
| Experience | 3 |
| Enquiry-Assistant | 3 |

**Enquiry-Assistant** (React, n8n, Gemini, MongoDB) is known to Echo but has no card or page on the site.

---

## 8. Performance

Desktop home page, first visit, headless Chrome with software graphics. Real devices will differ.

| Measure | Value |
|---|---|
| Total download | about 2.8 MB, 20 requests |
| 3D model | 2.5 MB compressed, 4.5 MB raw |
| Everything else | about 260 KB |
| First response | 0.55 s |
| First contentful paint | 4.0 s (inflated by software rendering) |

**Good:** images are lazy-loaded in AVIF/WebP with several sizes, fonts are preloaded, built files are cached for a year, and mobile skips the 3D model.

**Weak:** the model still downloads on desktop when reduced motion is on.

---

## 9. Accessibility, security, SEO

### Accessibility
- Skip link, labelled controls, live regions, and correct tab and dialog behaviour
- No images without alt text; no visible mobile links or buttons under 24 px high
- No sideways scrolling on any page at 1440 px or 390 px

I did not run a screen reader or a full contrast audit.

### Security
- Strict content policy: scripts only from the site itself. Inline styles are allowed.
- Framing limited to the same site; camera, microphone and location disabled
- API replies are never cached; rate limiting is indicated by `rate_limit_salted` and the client's 429 handling, but I did not trigger it
- No `Strict-Transport-Security` header was returned
- `/api/health` publicly shows the model name and passage count, which is low risk

This was ordinary-visitor testing, not a penetration test.

### SEO
- Unique title, description and canonical URL on every page
- Missing: share image, sitemap, structured data (JSON-LD)
- The three case studies place a script after `</html>`, which is invalid but harmless in practice

---

## 10. Issues and recommendations

| # | Priority | Issue | Fix |
|---|---|---|---|
| 1 | High | Echo sometimes returns excerpts instead of an answer | Validate and retry model JSON; check the budget logic; log every fallback |
| 2 | High | Replies can take 8 to 12 s against a 15 s timeout | Run retrieval and budget checks in parallel; cache the suggested questions; stream the answer |
| 3 | High | No `og:image`, although a large-image card is declared | Add a 1200×630 image per page |
| 4 | Medium | 2.5 MB 3D model on desktop | Use 16-bit vertex data; simplify the mesh; skip for reduced motion or data saver |
| 5 | Medium | Blank 404 page, including `/work/` | Add a styled 404 page; redirect `/work/` to `/#work` |
| 6 | Medium | Reset clears visible messages without asking, unless an AI answer was given | Check for visible messages, not only saved history |
| 7 | Medium | PDF omits Hire-Steward | Add it, or explain why |
| 8 | Medium | Wording differs between sources (below) | Use one agreed version |
| 9 | Medium | Public index contains private-style editing notes, such as an "older resume claim" being "stale" | Remove before publishing |
| 10 | Medium | 55 KB `theme-init.js` blocks rendering | Keep only the theme check in the head; defer the rest |
| 11 | Low | Mobile contents buttons have no space before the arrow ("Overview↓") | Add `gap: .45rem` to `.case-toc a` |
| 12 | Low | Mobile heading sits very close to the navigation | Add about 1rem of top space |
| 13 | Low | Script after `</html>` on case studies | Move it inside `<body>` |
| 14 | Low | 3D model cached for one hour only | Cache for a year; its URL is already versioned |
| 15 | Low | Email links need Gmail | Use `mailto:` and keep the copy button |
| 16 | Low | No sitemap or structured data | Add both |
| 17 | Low | API accepts more than 600 characters | Enforce the limit on the server |
| 18 | Low | Enquiry-Assistant missing from the site | Add a small card |

**Wording differences (issue 8)**

| Topic | Website | Elsewhere |
|---|---|---|
| Biztime role | "Primary backend and frontend developer" | PDF: "in a three-person team" |
| Ascent dates | March 2026 | PDF: Feb to Apr 2026 |
| Celery/Redis removal | "Within an hour" | Chat index: do not treat timing claims as newly measured |

**Worth a device check:** during one full-page mobile screenshot the hero image disappeared. It stayed visible in normal loading and scrolling, so this is probably a capture side effect. Rotating a real phone would confirm it.

---

## 11. Test coverage

**Passed in a real browser:** intro, theme switch, settings, nav hide and show, anchor links, project tabs, image viewer, expandable cards, copy email, chat greeting, return to and resume chat, chat reset. Rate-limit, outage and citation screens were checked with mocked replies; those screenshots have `MOCKED` in the name. All five inner pages loaded on desktop and mobile with no broken images, broken in-page links or JavaScript errors.

**Not tested**
- Server source code, database contents, prompts and exact limits
- A live reply from Groq, or a real rate limit
- Safari, Firefox and physical phones
- The Ascent app and GitHub projects beyond confirming that their links open
