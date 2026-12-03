# Source Code — `vijaykushwaha-03/Portfolio`

> **Looking for the live website?** Open **[Vijay Kushwaha — AI / ML Engineer Portfolio](https://vijaykushwaha-03.github.io/Portfolio/)** or download the **[Resume PDF](https://vijaykushwaha-03.github.io/Portfolio/assets/Vijay_Kushwaha_AI_ML_Resume.pdf)**.

Source repository for the zero-build static web app powering `https://vijaykushwaha-03.github.io/Portfolio/`.

- **Live Website**: https://vijaykushwaha-03.github.io/Portfolio/
- **Root Redirect**: https://vijaykushwaha-03.github.io/

## Structure
- `index.html` — Semantic editorial layout, [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) interactive controls (`sakuga-button`, `sakuga-input`, `sakuga-progress`, `sakuga-toast`, `sakuga-tooltip`), [Amicro Morphing](https://github.com/Subhan-code/Amicro--Micro-transitions-) micro-transitions (Dynamic Island, AI Reasoning Trace, Morphing Shapes, Sliding Pill), command palette (`Ctrl+K` / `⌘K`), resume PDF preview modal, mobile quick-action dock, and [Aura Clash UI](vendor/aura-clash/README.md) effects and sound controls.
- `css/styles.css` — Archival Paper (light) & Blueprint (dark) design tokens, `--sk-*` Sakuga VFX palette mapping, and fluid responsive grids from `375px` mobile through `2560px` wide displays.
- `vendor/sakuga-vfx/` — Official zero-dependency MIT Sakuga VFX custom elements (`button.js`, `tabs.js`, `input.js`, `progress.js`, `toast.js`, `tooltip.js`).
- `vendor/amicro-morph/` — Zero-build MIT Amicro Morphing & Micro-Transitions (`amicro-morph.css`, `amicro-morph.js`).
- `js/data.js` — Grounded architectural topologies (`Storm AI`, `DiversAbilities`, `Flow CFO`) and portfolio retriever index.
- `js/app.js` — Interactive Systems Blueprint Workbench, live Sakuga Progress trace simulator, dossier tabs, capability discipline filters, grounded retriever, and PDF viewer.
- `js/chatbot.js` — Portfolio assistant with conversation history, source links, and an inquiry form with opt-in sharing of recent chat messages.
- `assets/Vijay_Kushwaha_AI_ML_Resume.pdf` — Downloadable & previewable PDF resume.
- `tests/e2e_browser_test.ps1` — Automated headless Microsoft Edge CDP browser & multi-viewport E2E test suite.

## Publishing

### Portfolio chat

The Pages frontend and optional Worker share a passage index and a hybrid retriever. The index contains portfolio sections, text extracted from the résumé with PDF page links, public GitHub repository metadata, and README excerpts for featured repositories. Ranking combines sentence-vector cosine similarity with term rarity, title matches, and typo correction. The browser loads the English encoder when chat opens. It also compares short feedback messages to conversational examples to distinguish a correction, a request for simpler wording, and a polite close. An empty `portfolio-chat-endpoint` uses browser retrieval and an available on-device model. A configured Worker sends retrieved passages and up to three previous exchanges to Coarena.

Refresh the index after changing the portfolio or résumé, or to pick up GitHub changes. From the repository root, run `python -m pip install beautifulsoup4 pypdf` and `python chat-service/refresh_index.py`. Publish the generated `js/evidence.js` with the frontend and redeploy any configured Worker. Visitors use that snapshot without making GitHub requests.

From the repository root, deploy the Worker under your Cloudflare account using Wrangler:

```sh
npx wrangler deploy --config chat-service/wrangler.jsonc
npx wrangler secret put COARENA_KEY --config chat-service/wrangler.jsonc
npx wrangler secret put COARENA_MODEL --config chat-service/wrangler.jsonc
```

Enter a fresh Coarena credential and an available model ID at the respective prompts. Set the meta tag in `index.html` to the deployed Worker's HTTPS URL ending in `/chat`, then publish the frontend. For local testing, set the Worker's `LOCAL_ORIGIN` to the exact HTTP origin serving the portfolio. The production origin is already allowed. Provider errors and timeouts show a labeled portfolio-search answer.

The intended GitHub Pages publishing source is `main` at `/(root)`. With branch-based Pages publishing, `_config.yml` excludes the test files, showcase videos, and extra résumé copy from the deployed site.

## Run Automated Browser E2E Tests
Run the full multi-viewport & interactive browser test suite on Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\tests\e2e_browser_test.ps1
```

To also save viewport verification screenshots into `tests/screenshots/`:

```powershell
powershell -ExecutionPolicy Bypass -File .\tests\e2e_browser_test.ps1 -SaveScreenshots
```
