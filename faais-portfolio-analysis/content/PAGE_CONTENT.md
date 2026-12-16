# Page content

Text extracted automatically from the six captured HTML pages. Diagram text is included as bullet lists. The footer is the same on every page, so it appears once, under the home page.

---

## Faais K | AI & Backend Engineer

- **URL:** https://portfolio.faais-k.workers.dev/
- **Description:** Faais K is an AI and backend engineer in Kerala, India building AI applications, retrieval pipelines, and reliable software systems.
- **Source:** [captured](../source-code/index.html) · [readable](../source-code/readable/index.html)

### Hi, I am Faais

AI & Backend Engineer · Kerala, India

[Resume PDF ↓](https://portfolio.faais-k.workers.dev/Faais_K_Resume.pdf?v=dd5ccbc4) [faaisbinkasim@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=faaisbinkasim%40gmail.com)

*Image: Complete Echo 3D studio workstation with seated figure, waterfall desk, tower, monitor, and compact 75% mechanical keyboard*

#### Echo

Ready

Reset conversation and current draft? `[button] Cancel` `[button] Reset`

>_

Ask Echo a question about Faais K's projects, AI experience, or approach

`[button] Stop` `[button] Ask`

0/600

`[button] What have you built?` `[button] What's your AI experience?` `[button] How do you approach problems?` `[button] Resume conversation →`

`[button] Click sound: Off` `[button] Skip intro`

[Scroll to explore ↓](https://portfolio.faais-k.workers.dev/#work)

#### Selected work.

`[button] Artwork` `[button] Architecture` `[button] Preview`

Conceptual illustration System blueprint Application capture

*Image: Conceptual studio composition of layered candidate dossiers, brass alignment calipers, and match score cards representing Hire-Steward*

**Diagram: Hire-Steward local boundary and verification architecture**
- Hire-Steward: Fail-Closed Local Pipeline
- LOCAL LOOPBACK BOUNDARY
- 1. DOCUMENT INTAKE
- Local Parser & Adapters
- PDF, DOCX, Markdown, CSV ingestion
- DNS-pinned SSRF guard on public GET checks
- 2. CANDIDATE EVIDENCE
- Byte-Span Provenance Store
- Every extracted skill bound to source spans
- Full-text, BM25 & vector RRF retrieval
- 3. DETERMINISTIC HARD GATE
- 100-Pt Rubric & Pay Floor
- Exact Decimal INR compensation validation
- Missing facts emit gaps instead of hallucinations
- 4. HUMAN REVIEW FREEZE
- Canonical SHA-256 Packet
- Decoupled plan & submission approval states
- Tamper-checked before any handoff step
- IMPLEMENTED LOCALLY
- Dry-Run Simulator & Encrypted Vault
- Synthetic receipts & manual handoff workflow
- AES-256-CBC + HMAC-SHA256 verified backups
- 37/37 evals · 1,327 offline tests passing
- FENCED OFF BY DEFAULT
- Cloud AI & Auto-Apply Boundaries
- Hosted LLM keys disabled unless unlocked
- Live Playwright auto-submit & Gmail OAuth unbuilt
- Strict zero-spend offline safety boundary

*Image: Hire-Steward Preparation Workspace showing tailored draft review, explicit human approval gate, dry-run submit simulator, and evidence provenance*

Local-first AI job search workbench

October 2026 - Present

##### Hire-Steward

An AI-powered job search assistant that organizes your experience, matches opportunities against deterministic criteria, and prepares tailored application packets for human review.

Current scope: Document parsing, hybrid search, pay-floor gating, and encrypted backups run locally; hosted AI inference stays disabled and ATS dispatch uses a simulator.

[Case study →](https://portfolio.faais-k.workers.dev/work/hire-steward/) [GitHub ↗](https://github.com/faais-k/Hire-Steward) `[button] Ask assistant`

`[button] Artwork` `[button] Architecture` `[button] Preview`

Conceptual illustration System blueprint Application capture

*Image: Conceptual studio composition with a condenser microphone, acoustic waveform ribs, optical lens, and evaluation notebook representing Ascent*

**Diagram: Ascent multimodal split-lock architecture and fallback chain**
- Ascent: Split-Lock Multimodal Pipeline
- VERCEL + HUGGING FACE DOCKER SPACE
- RESUME PARSING
- pdfplumber + docx2txt
- Column-aware CV context
- SPEECH INPUT
- faster-whisper ASR
- Off-thread WAV transcription
- BROWSER VISION
- MediaPipe WASM
- Local landmarks (no video upload)
- CONCURRENCY MODEL
- Split-Lock Execution
- 1. LOCK READ
- Snapshot state & release
- 2. UNLOCKED EVAL
- Cosine + TF-IDF + anti-cheat
- 5-10s Qwen2.5 scoring
- 3. ATOMIC WRITE
- Idempotent Mongo persistence
- AI GATEWAY
- Provider Fallback
- Groq API (Primary)
- HF Inference API
- 5 fails -> 300s breaker
- 4-bit NF4 Qwen2.5-7B
- Template Evaluator
- ARCHITECTURE & SCOPE NOTES
- Dropped Celery & Redis within an hour to keep single-container HF Space memory reliable.
- 31 mocked tests pass; some scoring routes still invoke generation helper directly outside gateway.

*Image: Ascent AI Interview Simulator session setup interface with resume upload and practice configuration*

Multimodal speech, posture & LLM practice system

March 2026

##### Ascent: AI Interview Simulator

An AI interview simulator that helps candidates practice spoken or typed interviews and receive structured feedback on answers, speech delivery, and posture.

Scope: Practice application deployed across Vercel and Hugging Face Docker Spaces; combines local speech transcription, client-side webcam posture cues, and multi-provider LLM fallback.

[Case study →](https://portfolio.faais-k.workers.dev/work/ascent/) [Live app ↗](https://ascent-intrv.vercel.app) [GitHub ↗](https://github.com/faais-k/Multimodal-AI-interview-sim) `[button] Ask assistant`

`[button] Artwork` `[button] Architecture` `[button] Preview`

Conceptual illustration System blueprint Application capture

*Image: Conceptual studio composition featuring a job posting under a brass magnifying lens flagging deceptive anomaly patterns for JobGuard*

**Diagram: JobGuard hold-out pipeline and self-audit boundaries**
- JobGuard: Split Discipline & Hold-Out Matrix
- EMSCAD 17,880 ROWS (20:1)
- 1. ISOLATE
- 80 / 20 Split First
- 3,576 hold-out sealed
- 2. TRAIN ONLY
- Random Oversample
- 27,222 training rows
- 3. CLASSIFY
- TF-IDF + LinearSVC
- 10k terms + metadata
- 4. HOLD-OUT
- 89.02% Recall
- 82.57% Fraud F1
- Untouched Confusion Matrix (n = 3,576)
- PRED REAL
- PRED FRAUD
- REAL
- FRAUD
- 3,357
- TRUE NEG
- 46
- FALSE POS
- 19
- MISSED (FN)
- 154
- CAUGHT (89.0%)
- OPEN SELF-AUDIT FINDINGS
- Auxiliary Bugs Outside Primary Model
- 1. Explainer Leakage Risk
- Chi-square red-flag extraction ran across the full
- labelled corpus instead of strictly training rows.
- 2. Web Field Mapping Bug
- Credibility scoring receives job title in place of
- company name inside the Flask form handler.
- 3. Calibration & Endpoint Consistency
- Unscaled character lengths and route defaults need
- unified alignment in the next cleanup release.

*Image: JobGuard Fraudulent Job Posting Classifier verification web interface*

Imbalanced NLP classification & post-mortem audit

March 2026

##### JobGuard: Fraudulent Job Posting Classifier

A machine learning tool that identifies potentially fraudulent job postings, highlights suspicious wording patterns, and documents open explanation-layer checks.

Hold-out & audit: Achieves 89.02% fraud recall and 82.57% F1 on 3,576 untouched EMSCAD postings; accompanies metrics with a transparent code self-audit.

[Case study →](https://portfolio.faais-k.workers.dev/work/fraud-classifier/) [GitHub ↗](https://github.com/faais-k/Fraudulent-Job-Posting-Classifier) `[button] Ask assistant`

#### Systems built to be inspected.

Every AI workflow sits behind deterministic rules, explicit failure boundaries, and repeatable verification rather than blind prompt wrappers.

Retrieval & Grounding

##### Hybrid search with strict abstention

Merges full-text BM25 and dense vectors via Reciprocal Rank Fusion, then binds every claim to source spans or declines.

Hire-Steward & this portfolio index

Inspect failure boundary

Naive wrapper: Allow the model to extrapolate missing skills from a summary and submit to the application portal.

Guarded path: Compensation rules fail closed for human review; unpaid roles are blocked outright. -> Evidence store links every extracted fact strictly to original uploaded document spans. -> Unsupported requirements surface explicit evidence gaps instead of invented resume bullets. -> Packet content freezes under a SHA-256 checksum requiring separate user sign-off.

Verified: 0.0% hard-gate leakage across all 37 benchmark cases; 97.3% provenance grounding.

LLM Reliability

##### Lock-free multi-provider gateways

Routes across local 4-bit Qwen2.5-7B, Groq, and Hugging Face with backoff, circuit breaking, and deterministic fallbacks.

Ascent interview scorer

Inspect failure boundary

Naive wrapper: Hold a session mutex across the entire 10-second model call or deploy heavy Redis workers in a free single container.

Guarded path: Removed Celery and Redis shortly after adding them to keep single-container footprint lean. -> Acquire per-session async lock briefly to snapshot state, then release immediately. -> Run Whisper transcription and tiered LLM evaluation unlocked outside critical sections. -> Re-acquire lock briefly for idempotent atomic persistence into MongoDB.

Verified: Eliminated request deadlocks while cutting background broker failure points.

Clean ML Pipelines

##### Split-safe modeling & open audits

Keeps resampling strictly inside training folds on imbalanced data and surfaces honest explanation-layer findings alongside metrics.

JobGuard EMSCAD classifier (89% recall, 83% F1)

Inspect failure boundary

Naive wrapper: Oversample the full dataset with SMOTE before splitting and optimize raw accuracy.

Guarded path: Seal the stratified 20% hold-out test split (3,576 postings) before any resampling. -> Replace mixed-tabular SMOTE with train-partition-only random oversampling. -> Combine 10k TF-IDF n-grams with encoded metadata into LinearSVC. -> Document residual chi-square explanation leakage and credibility lookup issues transparently.

Verified: 89.02% fraud recall and 82.57% F1 on untouched hold-out postings.

Backend & Isolation

##### Async Python APIs, RBAC & safe network boundaries

FastAPI and async SQLAlchemy with PostgreSQL row locks, worker abort protocols, SSRF DNS-pinning, and multi-tenant isolation.

SwarmLens AI platform & Hire-Steward

Multimodal & Verification

##### Speech, browser vision & repeatable test suites

Local faster-whisper transcription, client MediaPipe posture cues, Prometheus/Loki telemetry, and automated end-to-end tests.

Ascent Docker Spaces + CI suites

##### Experience & education

[Full experience & resume →](https://portfolio.faais-k.workers.dev/resume/)

May 2026 to Present AI Intern SwarmLens Pvt. Ltd. · Remote

Working on applied AI pipelines, multi-tenant SaaS backend APIs, automated testing, and AI-agent service reliability.

Jul 2024 to Feb 2025 Software Engineer Intern (MEAN Stack) Biztime IT Solutions Pvt. Ltd. · Bangalore (on-site)

Completed on-site in Bangalore alongside final-year B.Sc. Computer Science coursework; primary backend and frontend developer across CRM workflows and legacy frontend modernization.

Jun 2025 to Jan 2026 Advanced Diploma in AI & ML Aesthetix Edu-Tech 91.1% · Distinction

911 / 1000 (91.1%) · Distinction. Applied machine learning, deep learning, and NLP project work.

Sep 2022 to May 2025 B.Sc. Computer Science Calicut University, MES College, Kerala

Undergraduate coursework in algorithms, operating systems, databases, and software engineering.

#### I enjoy pulling systems apart until I see how they break, then rebuilding them into calm, dependable tools.

Most of my projects start with a problem I wanted to test firsthand, such as making sense of messy job descriptions, practicing technical interviews on free-tier hosting, or checking why a classifier looked stronger on paper than inside its web handler.

Day to day, I like writing Python backends, fitting retrieval and language models around clear failure boundaries, and keeping interfaces quiet enough that the tool never gets in the way of the work.

[Engineering notes →](https://portfolio.faais-k.workers.dev/lab/) [Resume →](https://portfolio.faais-k.workers.dev/resume/) `[button] Ask what I’m exploring next`

##### Debugging logs & post-mortems

[Read all notes →](https://portfolio.faais-k.workers.dev/lab/)

Ascent: AI Interview Simulator Apr 2026

###### Why I deleted Celery and Redis an hour after adding them

Match async infrastructure to the deployment container you actually run.

[Read note →](https://portfolio.faais-k.workers.dev/lab/#deleting-celery-and-redis)

Hire-Steward Nov 2026

###### Fencing live cloud AI behind deterministic rubrics

An agentic workflow should stay testable, budget-bounded, and safe when hosted LLMs are turned off.

[Read note →](https://portfolio.faais-k.workers.dev/lab/#fencing-cloud-ai-until-verified)

JobGuard: Fraudulent Job Posting Classifier May 2026

###### What high hold-out F1 hid in my fraud classifier

Audit auxiliary explanation helpers and web form handlers with the same split rigor as the core classifier.

[Read note →](https://portfolio.faais-k.workers.dev/lab/#catching-my-own-chi2-leakage)

[Faais K](https://portfolio.faais-k.workers.dev/)

#### Let’s build something dependable.

Open to full-time AI and backend engineering roles across India and remote.

[faaisbinkasim@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=faaisbinkasim%40gmail.com) `[button] Copy email`
- [GitHub ↗](https://github.com/faais-k)
- [LinkedIn ↗](https://linkedin.com/in/faais-k)
- [Resume](https://portfolio.faais-k.workers.dev/resume/)
- [Download Resume](https://portfolio.faais-k.workers.dev/Faais_K_Resume.pdf?v=dd5ccbc4)

---

## Engineering Notes | Faais K

- **URL:** https://portfolio.faais-k.workers.dev/lab/
- **Description:** Architecture notes, deleted abstractions, and honest self-audits from Faais K's projects.
- **Source:** [captured](../source-code/lab.html) · [readable](../source-code/readable/lab.html)

### Debugging logs & honest post-mortems

Short technical write-ups documenting what broke, what I deleted after measuring, and the bugs I caught reading my own code.

[← Back to work](https://portfolio.faais-k.workers.dev/#work) [Resume →](https://portfolio.faais-k.workers.dev/resume/)

Ascent: AI Interview Simulator Apr 2026

#### Why I deleted Celery and Redis an hour after adding them

##### Takeaway

Match async infrastructure to the deployment container you actually run.

##### Context

During the April 2026 concurrency push on Ascent, Whisper transcription and 5 to 10 second LLM evaluations were blocking request handling inside a single-container Hugging Face Docker Space.

##### What failed

Adding separate Celery worker and Redis broker processes inside a resource-capped free Space proved heavier and more fragile than the workload warranted.

##### What changed

Deleted the broker stack within an hour, moved audio transcription onto async worker threads, adopted split-lock state updates, and paired it with adaptive frontend polling.

Evidence: Repository commit history covering async thread & split-lock migration in Ascent

Hire-Steward Nov 2026

#### Fencing live cloud AI behind deterministic rubrics

##### Takeaway

An agentic workflow should stay testable, budget-bounded, and safe when hosted LLMs are turned off.

##### Context

Job search automation carries asymmetric risk: fabricated experience bullets, missed compensation floors, or unintended applications cannot be undone once dispatched.

##### What failed

Delegating core eligibility matching or packet drafting to free-form LLM calls introduces nondeterminism and obscures policy regressions.

##### What changed

Built deterministic 100-point rubric evaluation, byte-span citation checks, and exact INR pay-floor rules first, keeping paid cloud inference disabled by default until verified.

Evidence: Deterministic 37/37 matching evaluation & 1,327 offline tests

JobGuard: Fraudulent Job Posting Classifier May 2026

#### What high hold-out F1 hid in my fraud classifier

##### Takeaway

Audit auxiliary explanation helpers and web form handlers with the same split rigor as the core classifier.

##### Context

The primary TF-IDF + LinearSVC pipeline isolated an 80/20 stratified hold-out split before oversampling, achieving 89.02% fraud recall and 82.57% F1 across 3,576 untouched postings.

##### What failed

A post-completion line-by-line review revealed three secondary bugs outside the headline metric: chi-square pattern mining ran across the full labelled corpus, character lengths stayed unscaled, and the web handler passed job title instead of company name into credibility scoring.

##### What changed

Published all three self-audit findings openly alongside the hold-out benchmark metrics.

Evidence: Direct hold-out confusion matrix verification & repository self-audit

---

## Resume | Faais K

- **URL:** https://portfolio.faais-k.workers.dev/resume/
- **Description:** NDA-safe web resume for Faais K: AI and backend engineering experience, verified systems, education, and capabilities.
- **Source:** [captured](../source-code/resume.html) · [readable](../source-code/readable/resume.html)

### Faais K

AI & Backend Engineer · Kerala, India

Early-career AI and backend engineer focused on grounded LLM applications, hybrid retrieval, and FastAPI services with explicit failure boundaries. Target roles: AI Engineer, AI/ML Developer, Software Engineer (AI), Forward Deployed Engineer.

[faaisbinkasim@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=faaisbinkasim%40gmail.com) [github.com/faais-k ↗](https://github.com/faais-k) [linkedin.com/in/faais-k ↗](https://linkedin.com/in/faais-k)

[Download Resume (62 KB PDF)](https://portfolio.faais-k.workers.dev/Faais_K_Resume.pdf?v=dd5ccbc4) [Open PDF ↗](https://portfolio.faais-k.workers.dev/Faais_K_Resume.pdf?v=dd5ccbc4) [Selected work](https://portfolio.faais-k.workers.dev/#work) [Engineering notes →](https://portfolio.faais-k.workers.dev/lab/)

[Experience ↓](https://portfolio.faais-k.workers.dev/resume/#experience) [Selected systems ↓](https://portfolio.faais-k.workers.dev/resume/#systems) [Capabilities ↓](https://portfolio.faais-k.workers.dev/resume/#capabilities) [Education ↓](https://portfolio.faais-k.workers.dev/resume/#education) Current role AI Intern, SwarmLens (May 2026 to Present, Remote)

Prior internship MEAN Stack, Biztime (Jul 2024 to Feb 2025, Bangalore on-site during final-year B.Sc.)

Education B.Sc. CS (2025, Kerala) · AI/ML Diploma (91.1%)

Verification Hire-Steward: 1,327 offline pytest checks; separate 570 Chromium + 82 Vitest CI suite

Internship roles are described within company NDA boundaries. Personal repositories include source code, architecture logs, and reproducible tests.

[Download Resume (PDF)](https://portfolio.faais-k.workers.dev/Faais_K_Resume.pdf?v=dd5ccbc4)

#### Experience

Described accurately within company NDA boundaries

SwarmLens Pvt. Ltd. May 2026 to Present Remote

##### AI Intern

Working on applied AI pipelines, multi-tenant SaaS backend APIs, automated testing, and AI-agent service reliability.
- Built multi-stage Python and FastAPI document-processing R&D prototypes using hybrid retrieval and rule-based evidence checks.
- Shipped features across multi-tenant REST endpoints with role-based access control and draft-review steps.
- Expanded automated backend test coverage, fixed authentication and authorization bugs, and supported agent-fleet reliability and observability operations.

Described at a general level to comply with company NDA; proprietary architectures, internal metrics, and client details are omitted.

Biztime IT Solutions Pvt. Ltd. Jul 2024 to Feb 2025 Bangalore (on-site)

##### Software Engineer Intern (MEAN Stack)

Completed on-site in Bangalore alongside final-year B.Sc. Computer Science coursework; primary backend and frontend developer across CRM workflows and legacy frontend modernization.
- Built order-to-cash and CRM workflows across 20 Express controllers and MongoDB models with session authentication, dashboards, and PDF/CSV exports.
- Led the migration of 83 legacy AngularJS 1.6 views to typed Angular 15 components with Angular Material while keeping existing Node.js/Express API contracts intact.

Internal platform names, client identities, and proprietary code are withheld under NDA.

#### Selected systems

Public repositories with documented limits

October 2026 - Present Sole contributor Local workbench active; external AI fenced off & dispatch simulated

##### Hire-Steward

Full-stack FastAPI and React 18 workbench with 31 relational data models, 20 schema migrations, deterministic 100-point rubric matching, encrypted backups, and 1,327 passing offline backend tests.

Proof: Evaluated across 37 deterministic rubric cases with 0.0% hard-gate leakage and 97.3% provenance grounding, alongside 1,327 offline Python tests and 82 frontend unit tests.

[Read case study →](https://portfolio.faais-k.workers.dev/work/hire-steward/)

March 2026 Sole author Deployed on Vercel & Hugging Face Docker Spaces

##### Ascent: AI Interview Simulator

Deployed a full-stack interview simulator pairing speech transcription, browser pose landmarks, CV parsing, and resilient multi-provider scoring across free-tier cloud infrastructure.

Proof: 140 commits across active development and maintenance, with 31 mocked backend unit and smoke checks passing after concurrency fixes.

[Read case study →](https://portfolio.faais-k.workers.dev/work/ascent/)

March 2026 Sole author Verified hold-out classifier with open self-audit backlog

##### JobGuard: Fraudulent Job Posting Classifier

Trained and evaluated an imbalanced NLP + metadata pipeline on 17,880 EMSCAD postings (4.84% fraud), achieving 89.02% fraud recall and 82.57% F1 on an isolated hold-out test split.

Proof: Direct evaluation of the serialized pipeline on 3,576 untouched test rows produced 154 true positives, 19 false negatives, 46 false positives, and 3,357 true negatives (98.18% accuracy).

[Read case study →](https://portfolio.faais-k.workers.dev/work/fraud-classifier/)

#### Capabilities

Mapped to verified project evidence

##### AI, Retrieval & Evaluation
- Hybrid retrieval & ranking: PostgreSQL to_tsquery + BM25 + ChromaDB 128-d feature-hash RRF (Hire-Steward)
- Multi-provider LLM gateways: Groq, HF Inference API, local 4-bit Qwen2.5-7B, fallback (Ascent)
- Speech & browser vision: faster-whisper ASR + MediaPipe WASM pose tracking (Ascent)
- Imbalanced NLP classification: TF-IDF + LinearSVC, train-only oversampling, 89% recall (EMSCAD)

##### Backend, Security & Durability
- Async Python & relational data: FastAPI, 31 SQLAlchemy models, 20 Alembic migrations (Hire-Steward)
- Queueing & concurrency control: SKIP LOCKED leases, Redis Streams, split-lock pattern (Hire-Steward / Ascent)
- Application security boundaries: Loopback middleware, DNS-pinned SSRF guard, HMAC replay locks
- Verification & test discipline: 1,327 offline pytest checks; separate 570 Chromium + 82 Vitest CI suite

#### Education & certifications

2022 to 2026
- Advanced Diploma in AI & ML , Aesthetix Edu-Tech (Jun 2025 to Jan 2026). 911 / 1000 (91.1%) · Distinction. Applied machine learning, deep learning, and NLP project work.
- AI - Machine Learning Engineer , IIB Education Pvt. Ltd. (Sep 2025). Grade B+. Supervised ML pipelines and model evaluation.
- B.Sc. Computer Science , Calicut University, MES College, Kerala (Sep 2022 to May 2025). Undergraduate coursework in algorithms, operating systems, databases, and software engineering.

---

## Hire-Steward | Faais K

- **URL:** https://portfolio.faais-k.workers.dev/work/hire-steward/
- **Description:** An AI-powered job search assistant that organizes your experience, matches opportunities against deterministic criteria, and prepares tailored application packets for human review.
- **Source:** [captured](../source-code/work__hire-steward.html) · [readable](../source-code/readable/work__hire-steward.html)

Local-first AI job search workbench

### Hire-Steward

An AI-powered job search assistant that organizes your experience, matches opportunities against deterministic criteria, and prepares tailored application packets for human review.

October 2026 - Present Sole contributor Local workbench active; external AI fenced off & dispatch simulated

Implemented vs. simulated: Implemented locally: document parsing, hybrid full-text and vector matching, compensation hard gates, SSRF protection, and encrypted backups. Under development or simulated: live hosted AI calls, browser auto-apply, and submission simulator receipts.

[← All selected work](https://portfolio.faais-k.workers.dev/#work) [Source on GitHub ↗](https://github.com/faais-k/Hire-Steward)

[Overview ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#overview) [Artwork & visuals ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#visuals) [Verification ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#verification) [How it works ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#how-it-works) [Architecture & stack ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#architecture-flow) [Additional captures ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#additional-captures) [Next projects ↓](https://portfolio.faais-k.workers.dev/work/hire-steward/#next-projects) Timeline October 2026 - Present

Ownership Sole contributor

Core stack
- Python 3.12
- FastAPI
- SQLAlchemy
- Alembic (20 migrations)
- PostgreSQL 17
- Redis Streams

#### Visuals & architecture

Click any stage to zoom and pan

Artwork Conceptual illustration

*Image: Conceptual studio composition of layered candidate dossiers, brass alignment calipers, and match score cards representing Hire-Steward*

Architecture System blueprint

**Diagram: Hire-Steward local boundary and verification architecture**
- Hire-Steward: Fail-Closed Local Pipeline
- LOCAL LOOPBACK BOUNDARY
- 1. DOCUMENT INTAKE
- Local Parser & Adapters
- PDF, DOCX, Markdown, CSV ingestion
- DNS-pinned SSRF guard on public GET checks
- 2. CANDIDATE EVIDENCE
- Byte-Span Provenance Store
- Every extracted skill bound to source spans
- Full-text, BM25 & vector RRF retrieval
- 3. DETERMINISTIC HARD GATE
- 100-Pt Rubric & Pay Floor
- Exact Decimal INR compensation validation
- Missing facts emit gaps instead of hallucinations
- 4. HUMAN REVIEW FREEZE
- Canonical SHA-256 Packet
- Decoupled plan & submission approval states
- Tamper-checked before any handoff step
- IMPLEMENTED LOCALLY
- Dry-Run Simulator & Encrypted Vault
- Synthetic receipts & manual handoff workflow
- AES-256-CBC + HMAC-SHA256 verified backups
- 37/37 evals · 1,327 offline tests passing
- FENCED OFF BY DEFAULT
- Cloud AI & Auto-Apply Boundaries
- Hosted LLM keys disabled unless unlocked
- Live Playwright auto-submit & Gmail OAuth unbuilt
- Strict zero-spend offline safety boundary

Preview Preparation workspace (offline mode)

*Image: Hire-Steward Preparation Workspace showing tailored draft review, explicit human approval gate, dry-run submit simulator, and evidence provenance*

#### Summary & verification scope

1,327 passed

Offline backend suite

Offline suite excluding live Docker Postgres (3 OS-specific skips)

82 passed

Frontend unit suite

16 Vitest files with strict TypeScript verification

37 / 37 (0.0% leakage)

Deterministic rubric benchmark

18 gated and 19 ungated cases (97.3% provenance grounding)

31 models, 20 migrations

Schema & views

14 React workbench views and documented architecture records

##### Outcome

Full-stack FastAPI and React 18 workbench with 31 relational data models, 20 schema migrations, deterministic 100-point rubric matching, encrypted backups, and 1,327 passing offline backend tests.

##### Verified proof

Evaluated across 37 deterministic rubric cases with 0.0% hard-gate leakage and 97.3% provenance grounding, alongside 1,327 offline Python tests and 82 frontend unit tests.

##### Honest scope note

Personal R&D repository on GitHub. Live cloud inference is disabled in default mode, source adapters use contract stubs with limited public GET checks, and submissions target a local simulator.

#### How it works & engineering decisions

##### Problem & motivation

Job automation scripts frequently invent unsupported resume bullets, bypass minimum pay rules, or risk firing broken external submissions.

I wanted to test how a job-search workbench behaves when every generated bullet must link to an exact source byte span and every outbound boundary fails closed.

Needed to run fully offline on a personal laptop without paid API usage, keep private documents isolated from network egress, and remain verifiable when live models are turned off.

##### Implementation & core challenges

Built a FastAPI and React 18 application with 31 SQLAlchemy models, hybrid job search (PostgreSQL full-text search, BM25, and ChromaDB fused via Reciprocal Rank Fusion), deterministic 7-category scoring, exact Decimal INR pay floors, SHA-256 packet freezing, leased background workers, and Encrypt-then-MAC encrypted backups.

Uploaded files (PDF, DOCX, Markdown, TXT, CSV, XLSX) are parsed outside the code tree into source-linked candidate fact spans. Hybrid retrieval ranks roles while deterministic rules classify each requirement as met, contradicted, or insufficient evidence. Application preparation freezes a content hash of the packet and requires separate plan and submission approval.

Closing subtle boundary failure modes: pinning resolved public IPs to block DNS-rebinding SSRF on job-board requests, handling timezone normalization on frozen approvals, and fencing leased worker queues via skip-locked database transactions.

##### Alternatives & redesigns

Evaluated headless browser auto-appliers and hosted cloud vector stores, choosing a local-first workbench with decoupled approval steps and synthetic simulator receipts instead.

Simplified an initial 14-state submission machine down to 9 states and standardized encrypted backup archives on AES-256-CBC paired with HMAC-SHA256 verification.

##### Outcomes, verification & lesson

Delivered a reproducible local job workbench passing offline rubric verification with zero pay-floor bypasses and zero reliance on paid API keys.

Verified lockfile integrity across 103 packages, ran the 37-case matching benchmark, executed 1,327 offline backend tests and 82 Vitest specs, with CI covering Postgres container integration and Playwright browser checks.

Live external AI providers remain disabled by default; local Chroma search uses deterministic feature hashing rather than a hosted embedding model; scanned-image PDFs flag manual OCR; autonomous Playwright browser apply and Gmail OAuth remain unimplemented.

Lesson: Writing architecture decision logs alongside strict automated boundary suites prevents silent policy drift as schema complexity grows.

#### Execution flow & technology

##### End-to-end request pipeline
- Loopback & Same-Origin Guard (403 non-local)
- Local Document Intake & Byte-Span Fact Store
- Hybrid Retrieval (Full-Text + BM25 + Vector RRF)
- Deterministic 100-pt Rubric & INR Pay Floor
- Decoupled User Sign-Off & Packet Hash Freeze
- Dry-Run Simulator / Manual Handoff & Encrypted Backup

Stack: Python 3.12 · FastAPI · SQLAlchemy · Alembic (20 migrations) · PostgreSQL 17 · Redis Streams · ChromaDB · React 18 · TypeScript

#### Additional captures

*Image: Hire-Steward Overview and Pipeline view showing local job intake, readiness diagnostics, and stage tracking*

Overview and pipeline tracking across local job intake and readiness checks.

*Image: Hire-Steward AI Gateway configuration panel showing local runtime routing and strict cloud spend controls*

AI Gateway panel enforcing hard spend caps and cloud inference controls.

#### Next projects

[Read engineering notes →](https://portfolio.faais-k.workers.dev/lab/)

##### Ascent: AI Interview Simulator

An AI interview simulator that helps candidates practice spoken or typed interviews and receive structured feedback on answers, speech delivery, and posture.

[Read case study →](https://portfolio.faais-k.workers.dev/work/ascent/)

##### JobGuard: Fraudulent Job Posting Classifier

A machine learning tool that identifies potentially fraudulent job postings, highlights suspicious wording patterns, and documents open explanation-layer checks.

[Read case study →](https://portfolio.faais-k.workers.dev/work/fraud-classifier/)

---

## Ascent: AI Interview Simulator | Faais K

- **URL:** https://portfolio.faais-k.workers.dev/work/ascent/
- **Description:** An AI interview simulator that helps candidates practice spoken or typed interviews and receive structured feedback on answers, speech delivery, and posture.
- **Source:** [captured](../source-code/work__ascent.html) · [readable](../source-code/readable/work__ascent.html)

Multimodal speech, posture & LLM practice system

### Ascent: AI Interview Simulator

An AI interview simulator that helps candidates practice spoken or typed interviews and receive structured feedback on answers, speech delivery, and posture.

March 2026 Sole author Deployed on Vercel & Hugging Face Docker Spaces

Implemented vs. simulated: Built strictly as an interview practice aid rather than an automated hiring filter. Browser posture cues execute locally without uploading camera video; unit tests mock external LLM endpoints and MongoDB.

[← All selected work](https://portfolio.faais-k.workers.dev/#work) [Source on GitHub ↗](https://github.com/faais-k/Multimodal-AI-interview-sim) [Open live app ↗](https://ascent-intrv.vercel.app)

[Overview ↓](https://portfolio.faais-k.workers.dev/work/ascent/#overview) [Artwork & visuals ↓](https://portfolio.faais-k.workers.dev/work/ascent/#visuals) [Verification ↓](https://portfolio.faais-k.workers.dev/work/ascent/#verification) [How it works ↓](https://portfolio.faais-k.workers.dev/work/ascent/#how-it-works) [Architecture & stack ↓](https://portfolio.faais-k.workers.dev/work/ascent/#architecture-flow) [Next projects ↓](https://portfolio.faais-k.workers.dev/work/ascent/#next-projects) Timeline March 2026

Ownership Sole author

Core stack
- FastAPI
- React 19
- MongoDB Motor
- faster-whisper
- Sentence Transformers
- Qwen2.5-7B

#### Visuals & architecture

Click any stage to zoom and pan

Artwork Conceptual illustration

*Image: Conceptual studio composition with a condenser microphone, acoustic waveform ribs, optical lens, and evaluation notebook representing Ascent*

Architecture System blueprint

**Diagram: Ascent multimodal split-lock architecture and fallback chain**
- Ascent: Split-Lock Multimodal Pipeline
- VERCEL + HUGGING FACE DOCKER SPACE
- RESUME PARSING
- pdfplumber + docx2txt
- Column-aware CV context
- SPEECH INPUT
- faster-whisper ASR
- Off-thread WAV transcription
- BROWSER VISION
- MediaPipe WASM
- Local landmarks (no video upload)
- CONCURRENCY MODEL
- Split-Lock Execution
- 1. LOCK READ
- Snapshot state & release
- 2. UNLOCKED EVAL
- Cosine + TF-IDF + anti-cheat
- 5-10s Qwen2.5 scoring
- 3. ATOMIC WRITE
- Idempotent Mongo persistence
- AI GATEWAY
- Provider Fallback
- Groq API (Primary)
- HF Inference API
- 5 fails -> 300s breaker
- 4-bit NF4 Qwen2.5-7B
- Template Evaluator
- ARCHITECTURE & SCOPE NOTES
- Dropped Celery & Redis within an hour to keep single-container HF Space memory reliable.
- 31 mocked tests pass; some scoring routes still invoke generation helper directly outside gateway.

Preview Session setup and resume upload

*Image: Ascent AI Interview Simulator session setup interface with resume upload and practice configuration*

#### Summary & verification scope

140 commits

Iteration history

Public single-author repository including Oct 2026 concurrency updates

31 passed (mocked)

Backend test suite

Five pytest modules covering gateway routing, scoring, and state idempotency

5 failures -> 300s cooldown

Circuit breaker guard

Automatic failover from hosted inference to local quantized model or template evaluator

Vercel + HF Space

Hosting architecture

React frontend proxying API traffic into a single-container FastAPI runtime

##### Outcome

Deployed a full-stack interview simulator pairing speech transcription, browser pose landmarks, CV parsing, and resilient multi-provider scoring across free-tier cloud infrastructure.

##### Verified proof

140 commits across active development and maintenance, with 31 mocked backend unit and smoke checks passing after concurrency fixes.

##### Honest scope note

Public GitHub repository and live frontend preview. Unit tests stub network LLM responses and database connections.

#### How it works & engineering decisions

##### Problem & motivation

Candidates practising alone struggle to connect their own resume context with spoken pacing, filler analysis, and eye-line delivery on free-tier servers.

I wanted to engineer a multi-stage speech and LLM workflow that runs reliably inside single-container memory limits, cold starts, and rate-limited APIs.

Zero dedicated paid GPU clusters, 5 to 10 second scoring latency risking session deadlocks, and low browser CPU budgets for real-time webcam checks.

##### Implementation & core challenges

Built a FastAPI and MongoDB Motor service using faster-whisper speech transcription, pdfplumber and docx2txt column-aware CV parsing, semantic embedding similarity with anti-copy checks, Qwen scoring with tiered fallback, Prometheus metrics, and a React 19 + MediaPipe WASM UI.

Audio responses normalize to 16 kHz mono WAV before off-thread transcription. Session locks protect only quick state snapshots and atomic writes (split-lock concurrency), keeping long model calls unlocked. Browser WASM samples pose landmarks locally twice per second without streaming video frames.

Eliminating overlapping lock deadlocks between scoring and follow-up generation while staying within free container RAM budgets.

##### Alternatives & redesigns

Initially ran server-side video frame processing and briefly added a Celery plus Redis worker queue before moving posture inference to browser WASM and simplifying background execution in-process.

Removed OpenCV from the backend in favor of client-side WASM landmarks, and deleted Celery plus Redis within an hour of introducing them because a single-container Space performed more reliably with split-lock async threads and adaptive polling.

##### Outcomes, verification & lesson

Shipped a publicly accessible React + FastAPI interview simulator instrumented with Prometheus observability and multi-tier fallback protection.

31 pytest unit and state-machine checks paired with automated code formatting and CI runs on GitHub Actions.

Some scoring routes call the model helper directly rather than passing through the unified gateway; CPU containers downscale from mpnet to MiniLM embeddings; refreshed auth storage keys need alignment during extended sessions.

Lesson: Removing premature broker queues in favor of narrow lock scopes directly improved reliability inside constrained container environments.

#### Execution flow & technology

##### End-to-end request pipeline
- React 19 + MediaPipe WASM Landmarks (Browser-only)
- FastAPI Service with Rate Limiter & Prometheus Telemetry
- Audio Normalization & Off-Thread faster-whisper Transcription
- Split-Lock Concurrency & Anti-Copy Similarity Scoring
- Gateway Fallback: Groq -> HF Circuit Breaker -> Local 4-bit GPU -> Template
- MongoDB State Persistence with Atomic File Fallback

Stack: FastAPI · React 19 · MongoDB Motor · faster-whisper · Sentence Transformers · Qwen2.5-7B · BitsAndBytes 4-bit NF4 · MediaPipe WASM · Prometheus

#### Next projects

[Read engineering notes →](https://portfolio.faais-k.workers.dev/lab/)

##### Hire-Steward

An AI-powered job search assistant that organizes your experience, matches opportunities against deterministic criteria, and prepares tailored application packets for human review.

[Read case study →](https://portfolio.faais-k.workers.dev/work/hire-steward/)

##### JobGuard: Fraudulent Job Posting Classifier

A machine learning tool that identifies potentially fraudulent job postings, highlights suspicious wording patterns, and documents open explanation-layer checks.

[Read case study →](https://portfolio.faais-k.workers.dev/work/fraud-classifier/)

---

## JobGuard: Fraudulent Job Posting Classifier | Faais K

- **URL:** https://portfolio.faais-k.workers.dev/work/fraud-classifier/
- **Description:** A machine learning tool that identifies potentially fraudulent job postings, highlights suspicious wording patterns, and documents open explanation-layer checks.
- **Source:** [captured](../source-code/work__fraud-classifier.html) · [readable](../source-code/readable/work__fraud-classifier.html)

Imbalanced NLP classification & post-mortem audit

### JobGuard: Fraudulent Job Posting Classifier

A machine learning tool that identifies potentially fraudulent job postings, highlights suspicious wording patterns, and documents open explanation-layer checks.

March 2026 Sole author Verified hold-out classifier with open self-audit backlog

Implemented vs. simulated: Primary TF-IDF + LinearSVC classifier generalizes cleanly on the stratified 20% hold-out split (3,576 rows); post-completion audit surfaced explanation-layer leakage and a credibility input mapping defect documented openly below.

[← All selected work](https://portfolio.faais-k.workers.dev/#work) [Source on GitHub ↗](https://github.com/faais-k/Fraudulent-Job-Posting-Classifier)

[Overview ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#overview) [Artwork & visuals ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#visuals) [Verification ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#verification) [How it works ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#how-it-works) [Architecture & stack ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#architecture-flow) [Next projects ↓](https://portfolio.faais-k.workers.dev/work/fraud-classifier/#next-projects) Timeline March 2026

Ownership Sole author

Core stack
- Python
- scikit-learn 1.6
- imbalanced-learn
- TF-IDF
- LinearSVC
- Flask

#### Visuals & architecture

Click any stage to zoom and pan

Artwork Conceptual illustration

*Image: Conceptual studio composition featuring a job posting under a brass magnifying lens flagging deceptive anomaly patterns for JobGuard*

Architecture System blueprint

**Diagram: JobGuard hold-out pipeline and self-audit boundaries**
- JobGuard: Split Discipline & Hold-Out Matrix
- EMSCAD 17,880 ROWS (20:1)
- 1. ISOLATE
- 80 / 20 Split First
- 3,576 hold-out sealed
- 2. TRAIN ONLY
- Random Oversample
- 27,222 training rows
- 3. CLASSIFY
- TF-IDF + LinearSVC
- 10k terms + metadata
- 4. HOLD-OUT
- 89.02% Recall
- 82.57% Fraud F1
- Untouched Confusion Matrix (n = 3,576)
- PRED REAL
- PRED FRAUD
- REAL
- FRAUD
- 3,357
- TRUE NEG
- 46
- FALSE POS
- 19
- MISSED (FN)
- 154
- CAUGHT (89.0%)
- OPEN SELF-AUDIT FINDINGS
- Auxiliary Bugs Outside Primary Model
- 1. Explainer Leakage Risk
- Chi-square red-flag extraction ran across the full
- labelled corpus instead of strictly training rows.
- 2. Web Field Mapping Bug
- Credibility scoring receives job title in place of
- company name inside the Flask form handler.
- 3. Calibration & Endpoint Consistency
- Unscaled character lengths and route defaults need
- unified alignment in the next cleanup release.

Preview Flask verification interface

*Image: JobGuard Fraudulent Job Posting Classifier verification web interface*

#### Summary & verification scope

89.02% (154 / 173)

Fraud recall (hold-out)

Isolated stratified 20% EMSCAD test split (3,576 rows)

82.57% F1 · 77.00% P

Fraud F1 & precision

Confusion matrix: 3,357 TN, 46 FP, 19 FN, 154 TP

0.860 mean

5-fold macro F1

Cross-validation across 5 stratified folds without oversampling leakage

17,880 rows (20:1)

Class distribution

17,014 legitimate vs 866 fraudulent postings, zero duplicates

##### Outcome

Trained and evaluated an imbalanced NLP + metadata pipeline on 17,880 EMSCAD postings (4.84% fraud), achieving 89.02% fraud recall and 82.57% F1 on an isolated hold-out test split.

##### Verified proof

Direct evaluation of the serialized pipeline on 3,576 untouched test rows produced 154 true positives, 19 false negatives, 46 false positives, and 3,357 true negatives (98.18% accuracy).

##### Honest scope note

Advisory classifier rather than a verified fraud guarantee; includes documented post-hoc findings in the auxiliary explanation layer and web credibility lookup.

#### How it works & engineering decisions

##### Problem & motivation

Severe 20:1 class imbalance causes naive classifiers to score 95% raw accuracy while missing nearly all fraudulent job listings.

I wanted a strict study on training mixed text-and-tabular models without oversampling contamination, served behind a clean Flask verification interface.

High metadata sparsity across salary and department columns, mixed sparse TF-IDF matrices with unscaled length integers, and only 173 positive test examples.

##### Implementation & core challenges

Combined 10k TF-IDF unigrams/bigrams with one-hot categorical features and listing length metadata, executed the stratified 80/20 split first, resampled strictly the training fold, trained a LinearSVC pipeline, and wrapped it in Flask prediction endpoints.

Submitted job listings transform identically through the fitted ColumnTransformer. Signed hyperplane margins map to High, Medium, and Low risk bands alongside pattern-based sensitive information checks.

Preventing synthetic resampling leakage across train/test boundaries and diagnosing solver instability across unscaled numeric length inputs.

##### Alternatives & redesigns

Benchmarked balanced Logistic Regression (0.37 fraud F1 with convergence warnings on unscaled lengths) and SMOTE before replacing synthetic tabular interpolation with train-split random oversampling.

Discarded SMOTE once validation showed synthetic minority vectors distorted binary metadata columns; preserved detailed failure notes in the public repository.

##### Outcomes, verification & lesson

Demonstrated strong fraud detection on held-out postings while catching secondary explanation defects through post-completion inspection.

Audited the serialized pipeline directly against the exact stratified hold-out partition: 89.02% fraud recall, 77.00% precision, and 82.57% fraud F1.

Open self-audit items scheduled for the next pass: (1) auxiliary chi-square red-flag extraction ran across the full labelled corpus rather than train-only; (2) web form credibility lookup passes job title instead of company profile name; (3) web form and API routes diverge on default logo flags; (4) dependency lockfile needs explicit publication.

Lesson: Strong hold-out test scores can mask leakage in auxiliary explanation helpers and web handler plumbing unless every code path is audited end-to-end.

#### Execution flow & technology

##### End-to-end request pipeline
- EMSCAD Corpus (17,880 Rows, 4.84% Fraud)
- Stratified 80/20 Split Before Any Resampling
- Train-Only Random Oversampling (27,222 Training Rows)
- 10k TF-IDF + Categorical & Metadata LinearSVC
- Margin Risk Banding & Sensitive Info Guardrails
- Flask Web & JSON Verification Endpoints

Stack: Python · scikit-learn 1.6 · imbalanced-learn · TF-IDF · LinearSVC · Flask · Pandas

#### Next projects

[Read engineering notes →](https://portfolio.faais-k.workers.dev/lab/)

##### Hire-Steward

An AI-powered job search assistant that organizes your experience, matches opportunities against deterministic criteria, and prepares tailored application packets for human review.

[Read case study →](https://portfolio.faais-k.workers.dev/work/hire-steward/)

##### Ascent: AI Interview Simulator

An AI interview simulator that helps candidates practice spoken or typed interviews and receive structured feedback on answers, speech delivery, and posture.

[Read case study →](https://portfolio.faais-k.workers.dev/work/ascent/)
