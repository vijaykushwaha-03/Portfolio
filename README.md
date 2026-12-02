# Source Code — `vijaykushwaha-03/Portfolio`

> **Looking for the live website?** Open **[Vijay Kushwaha — AI / ML Engineer Portfolio](https://vijaykushwaha-03.github.io/Portfolio/)** or download the **[Resume PDF](https://vijaykushwaha-03.github.io/Portfolio/assets/Vijay_Kushwaha_AI_ML_Resume.pdf)**.

Source repository for the zero-build static web app powering `https://vijaykushwaha-03.github.io/Portfolio/`.

- **Live Website**: https://vijaykushwaha-03.github.io/Portfolio/
- **Root Redirect**: https://vijaykushwaha-03.github.io/

## Structure
- `index.html` — Semantic editorial layout, [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) interactive controls (`sakuga-button`, `sakuga-tabs`, `sakuga-input`, `sakuga-progress`, `sakuga-toast`, `sakuga-tooltip`), [Amicro Morphing](https://github.com/Subhan-code/Amicro--Micro-transitions-) micro-transitions (Dynamic Island, AI Reasoning Trace, Morphing Shapes, Sliding Pill), command palette (`Ctrl+K` / `⌘K`), resume PDF preview modal, and mobile quick-action dock.
- `css/styles.css` — Archival Paper (light) & Blueprint (dark) design tokens, `--sk-*` Sakuga VFX palette mapping, and fluid responsive grids from `375px` mobile through `2560px` wide displays.
- `vendor/sakuga-vfx/` — Official zero-dependency MIT Sakuga VFX custom elements (`button.js`, `tabs.js`, `input.js`, `progress.js`, `toast.js`, `tooltip.js`).
- `vendor/amicro-morph/` — Zero-build MIT Amicro Morphing & Micro-Transitions (`amicro-morph.css`, `amicro-morph.js`).
- `js/data.js` — Grounded architectural topologies (`Storm AI`, `DiversAbilities`, `Flow CFO`) and portfolio retriever index.
- `js/app.js` — Interactive Systems Blueprint Workbench, live Sakuga Progress trace simulator, dossier tabs, capability discipline filters, grounded retriever, and PDF viewer.
- `js/chatbot.js` — Browser-side portfolio assistant using the same searchable content as the command palette. The inquiry form uses FormSubmit for delivery, with an email-app fallback and opt-in sharing of recent chat messages.
- `assets/Vijay_Kushwaha_AI_ML_Resume.pdf` — Downloadable & previewable PDF resume.
- `tests/e2e_browser_test.ps1` — Automated headless Microsoft Edge CDP browser & multi-viewport E2E test suite.

## Publishing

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
