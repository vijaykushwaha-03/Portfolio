# Vijay Kushwaha — AI / ML Engineer Portfolio

Zero-build, editorial systems portfolio engineered for **Vijay Kushwaha** (AI / ML Engineer — LangGraph, Hybrid RAG, RAGAS, MCP, FastAPI, Django, Financial Risk ML).

- **Live Portfolio**: https://vijaykushwaha-03.github.io/Portfolio/
- **Repository**: https://github.com/vijaykushwaha-03/Portfolio

## Structure
- `index.html` — Semantic editorial layout, command palette (`Ctrl+K` / `⌘K`), resume PDF preview modal, and mobile quick-action dock.
- `css/styles.css` — Archival Paper (light) & Blueprint (dark) design tokens, fluid responsive grids from `375px` mobile through `2560px` wide displays.
- `js/data.js` — Grounded architectural topologies (`Storm AI`, `DiversAbilities`, `Flow CFO`) and portfolio retriever index.
- `js/app.js` — Interactive Systems Blueprint Workbench, live trace simulator, dossier tabs, capability discipline filters, grounded retriever, and PDF viewer.
- `assets/Vijay_Kushwaha_AI_ML_Resume.pdf` — Downloadable & previewable PDF resume.
- `tests/e2e_browser_test.ps1` — Automated headless Microsoft Edge CDP browser & multi-viewport E2E test suite.

## Run Automated Browser E2E Tests
Run the full multi-viewport & interactive browser test suite on Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\tests\e2e_browser_test.ps1
```

To also save viewport verification screenshots into `tests/screenshots/`:

```powershell
powershell -ExecutionPolicy Bypass -File .\tests\e2e_browser_test.ps1 -SaveScreenshots
```
