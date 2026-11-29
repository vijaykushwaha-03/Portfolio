/**
 * Grounded architectural topologies & knowledge index derived strictly
 * from Vijay Kushwaha's resume (Copy of vijay_aiml_latest.pdf).
 */

(function (global) {
  const SYSTEMS = {
  storm: {
    id: 'storm',
    subtitle: 'Council Policy Intelligence · PGVector + LangGraph + RAGAS',
    stack: ['Python', 'LangGraph', 'PostgreSQL', 'PGVector', 'RAGAS', 'LLMs'],
    nodes: [
      {
        step: '01 · INGEST',
        name: 'Council Scope Guard',
        badge: 'ISOLATION',
        desc: 'Enforces council-aware context isolation so policy queries and vector filters remain strictly scoped to the authorized council boundary.',
        input: 'Council ID + Policy Query',
        output: 'Scoped Tenant Filter'
      },
      {
        step: '02 · RETRIEVE',
        name: 'PGVector Hybrid Search',
        badge: 'POSTGRESQL',
        desc: 'Executes semantic + relational retrieval inside PostgreSQL & PGVector over domain-specific policy documents.',
        input: 'Query Embedding + SQL Filter',
        output: 'Ranked Policy Passages'
      },
      {
        step: '03 · REASON',
        name: 'LangGraph Workflow',
        badge: 'AGENTIC DAG',
        desc: 'Orchestrates stateful reasoning nodes, policy cross-checks, and structured evidence synthesis via LangGraph.',
        input: 'Scoped Context + State',
        output: 'Draft Policy Synthesis'
      },
      {
        step: '04 · VALIDATE',
        name: 'Grounding & Constraints',
        badge: 'GUARDRAILS',
        desc: 'Applies strict grounding, schema validation, and response constraints to prevent ungrounded claims and preserve data integrity.',
        input: 'Draft Answer + Citations',
        output: 'Constrained Response'
      },
      {
        step: '05 · EVALUATE',
        name: 'RAGAS & APM Loop',
        badge: 'OBSERVABILITY',
        desc: 'Monitors retrieval precision, faithfulness, and production performance continuously with RAGAS pipelines and APM.',
        input: 'Trace + Retrieved Chunks',
        output: 'RAGAS Quality Telemetry'
      }
    ]
  },

  divers: {
    id: 'divers',
    subtitle: 'Multilingual Enterprise RAG · Qdrant + Reranking + SSE + Redis',
    stack: ['Python', 'Django', 'OpenAI', 'Qdrant', 'RAGAS', 'Redis', 'SSE'],
    nodes: [
      {
        step: '01 · INGEST',
        name: 'Structured Chunking',
        badge: 'MULTI-FORMAT',
        desc: 'Processes diverse file formats using structured chunking and metadata enrichment for multi-tenant document intelligence.',
        input: 'PDF / Docs / Multi-Format',
        output: 'Enriched Tenant Chunks'
      },
      {
        step: '02 · SEARCH',
        name: 'Qdrant Hybrid Search',
        badge: 'MULTI-TENANT',
        desc: 'Queries Qdrant vector collections with tenant isolation plus Global AI Search and Content Recommendation endpoints.',
        input: 'Multilingual Query + Tenant',
        output: 'Candidate Embeddings'
      },
      {
        step: '03 · RERANK',
        name: 'Dynamic Reranker',
        badge: 'PRECISION',
        desc: 'Re-scores retrieved contexts dynamically before prompt assembly to sharpen context precision and minimize hallucination.',
        input: 'Top-K Candidates',
        output: 'High-Precision Context'
      },
      {
        step: '04 · STREAM',
        name: 'SSE + Redis Cache',
        badge: 'REAL-TIME',
        desc: 'Delivers multilingual OpenAI-powered responses over Server-Sent Events (SSE) accelerated with Redis caching.',
        input: 'Prompt + Language Context',
        output: 'Low-Latency SSE Stream'
      },
      {
        step: '05 · BENCHMARK',
        name: 'Continuous RAGAS',
        badge: 'FAITHFULNESS',
        desc: 'Continuously benchmarks retrieval accuracy and response faithfulness with RAGAS evaluation frameworks.',
        input: 'Streamed QA Pairs',
        output: 'Accuracy & Faithfulness'
      }
    ]
  },

  flow: {
    id: 'flow',
    subtitle: 'ML Financial Risk Engine · 19 Features + Celery + V2→V3 Shadow Eval',
    stack: ['Python', 'Django', 'SQL', 'Celery', 'Scikit-learn', 'MLOps'],
    nodes: [
      {
        step: '01 · FEATURES',
        name: '19-Feature Pipeline',
        badge: 'SQL + PYTHON',
        desc: 'Builds 19 risk features covering payment history, overdue receivables, write-offs, credit utilization, seasonality, and collections.',
        input: 'Historical Invoice & Behavior',
        output: '19-Dim Feature Vector'
      },
      {
        step: '02 · INFERENCE',
        name: 'Celery Risk Worker',
        badge: 'ASYNC ML',
        desc: 'Executes asynchronous Scikit-learn risk inference predicting late payments, severe delays, and non-payment risk.',
        input: 'Tenant Feature Batch',
        output: 'Risk Tier Probabilities'
      },
      {
        step: '03 · SHADOW',
        name: 'V2 → V3 Shadow Eval',
        badge: 'MIGRATION',
        desc: 'Runs V3 ML predictions in shadow mode alongside V2 deterministic rules for side-by-side risk-score comparison.',
        input: 'V2 Rule Score + V3 ML Score',
        output: 'Delta Comparison Log'
      },
      {
        step: '04 · SAFEGUARD',
        name: 'Validation & Rollback',
        badge: 'OPERATIONAL GATE',
        desc: 'Enforces outcome-data requirements, tenant-specific training gates, controlled ML adjustments, and instant rollback safeguards.',
        input: 'Model Metrics + Thresholds',
        output: 'Validated Score Release'
      },
      {
        step: '05 · PERSIST',
        name: 'Versioned Risk Ledger',
        badge: 'CONFIGURABLE',
        desc: 'Persists predictions with explicit model version metadata into a configurable financial risk-scoring architecture.',
        input: 'Approved Risk Adjustment',
        output: 'Auditable DB Record'
      }
    ]
  }
};

const KB_ITEMS = [
  {
    title: 'Download Resume PDF',
    category: 'ACTION · RESUME',
    keywords: 'resume cv pdf download vijay kushwaha',
    snippet: 'Download Copy of Vijay Kushwaha AI / ML Engineer Resume (PDF).',
    action: 'download'
  },
  {
    title: 'Open LinkedIn Profile',
    category: 'ACTION · SOCIAL',
    keywords: 'linkedin profile social contact network',
    snippet: 'linkedin.com/in/vijay-kushwaha-b31ba6218',
    href: 'https://www.linkedin.com/in/vijay-kushwaha-b31ba6218',
    external: true
  },
  {
    title: 'Open GitHub Profile',
    category: 'ACTION · CODE',
    keywords: 'github repositories code vijaykushwaha-03',
    snippet: 'github.com/vijaykushwaha-03',
    href: 'https://github.com/vijaykushwaha-03',
    external: true
  },
  {
    title: 'Storm AI — Council Policy Intelligence System',
    category: 'COMPANY PROJECT · SYS—01 · PRODUCTION',
    keywords: 'storm ai company vrinsoft production council policy rag postgresql pgvector langgraph llms ragas grounding isolation',
    snippet: 'Production company policy RAG with council-aware context isolation, LangGraph reasoning, strict grounding, and RAGAS evaluation.',
    href: '#systems'
  },
  {
    title: 'DiversAbilities — Multilingual AI / RAG Platform',
    category: 'COMPANY PROJECT · SYS—02 · PRODUCTION',
    keywords: 'diversabilities company vrinsoft production multilingual rag qdrant hybrid search reranking sse streaming redis openai django ragas recommendations',
    snippet: 'Production company multi-tenant Qdrant RAG platform with structured chunking, dynamic reranking, SSE streaming, Redis caching, and Global AI Search APIs.',
    href: '#systems'
  },
  {
    title: 'Flow CFO — ML Financial Risk Assessment Engine',
    category: 'COMPANY PROJECT · SYS—03 · PRODUCTION',
    keywords: 'flow cfo company vrinsoft production financial risk ml 19 features scikit-learn celery django sql v2 v3 shadow evaluation rollback mlops',
    snippet: 'Production company payment-risk ML pipeline with 19 risk features, model versioning, shadow V2-to-V3 evaluation, and rollback safeguards.',
    href: '#systems'
  },
  {
    title: 'Vrinsoft Technology Pvt. Ltd. — Associate JR AI / ML Developer',
    category: 'EXPERIENCE · AUG 2025 – PRESENT',
    keywords: 'vrinsoft experience fastapi django langgraph pgvector openai local llm celery redis apm ragas',
    snippet: 'Architecting AI microservices (FastAPI, Django), hybrid PGVector RAG pipelines, LangGraph agents, Celery/Redis async workers, and RAGAS/APM.',
    href: '#experience'
  },
  {
    title: 'Wisenetic Solutions — Software Engineer Trainee (Python Backend)',
    category: 'EXPERIENCE · JAN 2025 – JUL 2025',
    keywords: 'wisenetic python backend django rest framework drf postgresql query optimization third-party apis',
    snippet: 'Built Django REST Framework APIs, optimized PostgreSQL queries, and implemented rigorous validation & third-party API integrations.',
    href: '#experience'
  },
  {
    title: 'AI Observability, Evaluation & MCP Stack',
    category: 'CAPABILITIES · EVAL',
    keywords: 'ragas langsmith langfuse model context protocol mcp observability evaluation',
    snippet: 'Production experience with RAGAS, LangSmith, LangFuse, and Model Context Protocol (MCP).',
    href: '#capabilities'
  },
  {
    title: 'Databases & Vector Stores (Qdrant, PGVector, Neo4j, Redis, PostgreSQL)',
    category: 'CAPABILITIES · DATA',
    keywords: 'qdrant pgvector neo4j redis postgresql sql vector graph database',
    snippet: 'Hybrid vector search, knowledge graphs, caching, and relational query tuning across Qdrant, PGVector, Neo4j, Redis, and PostgreSQL.',
    href: '#capabilities'
  },
  {
    title: 'Certifications (OpenAI Academy, Google Cloud, Analytics Vidhya)',
    category: 'CREDENTIALS',
    keywords: 'certifications openai academy agents workflows google cloud badges analytics vidhya ml ai',
    snippet: 'Verified credentials from OpenAI Academy (Agents & Workflows), Google Cloud Badges, and Analytics Vidhya.',
    href: '#credentials'
  },
  {
    title: 'Education — MCA (LJ University) & BCA (President Institute)',
    category: 'EDUCATION',
    keywords: 'education mca bca lj university president institute ahmedabad cgpa 7.49 7.52 2025 2023',
    snippet: 'MCA from LJ University (2025, CGPA 7.49) and BCA from President Institute (2023, CGPA 7.52), Ahmedabad.',
    href: '#experience'
  },
  {
    title: 'AIuthor — Agentic Long-Form Book Generation System',
    category: 'GITHUB · AI & MULTI-AGENT',
    keywords: 'aiuthor langgraph fastapi pgvector bm25 hybrid rag book generation multi-agent',
    snippet: '8 cooperative LangGraph agents with PostgreSQL + pgvector hybrid RAG and DOCX/PDF export.',
    href: '#github-builds'
  },
  {
    title: 'SafeEye AI & Radiology Report Structuring (Vision & Healthcare)',
    category: 'GITHUB · ML & VISION',
    keywords: 'safeeye yolov8 gemini cctv radiology medgemma medsiglip medasr bigmart prometheus vision',
    snippet: 'YOLOv8 + Gemini workplace safety monitor, MedGemma 27B radiology structuring, and BigMart ML FastAPI deployment.',
    href: '#github-builds'
  },
  {
    title: 'AI Calling Agent (Asterisk PBX) & MCP Servers',
    category: 'GITHUB · VOICE & MCP',
    keywords: 'calling agent asterisk sip whisper tts coqui mcp fastmcp samarth data.gov.in',
    snippet: 'Local Whisper + Gemini + Coqui XTTS voice calling agent and FastMCP tool-discovery servers.',
    href: '#github-builds'
  },
  {
    title: 'ShipTrade (CargoFluxx) — Personal Full-Stack Container Platform',
    category: 'PERSONAL PROJECT · SYS—04 · LIVE DEPLOYED',
    keywords: 'shiptrade cargofluxx personal full-stack project shipping container booking vercel render react vite django rest postgresql celery otp kyc bill of lading cro ai-built',
    snippet: 'Personal end-to-end full-stack maritime logistics platform (cargofluxx.vercel.app) with 10-step BL workflow, React/Vite UI, and 16-app Django DRF backend.',
    href: '#systems'
  }
];

  const LENS_CONTENT = {
    overview: {
      badge: 'AT A GLANCE · FOR EVERY VISITOR',
      headline: 'Bridging dependable backend code with practical, trustworthy AI.',
      copy: 'From writing my first backend APIs during college to shipping production AI platforms at Vrinsoft Technology, I care about software that actually works for people — fast, honest, well-tested, and easy to maintain.',
      highlights: [
        '1+ Yr Production AI & Python Backend',
        '4 Flagship Production & Live Apps',
        '70+ Open-Source GitHub Repositories'
      ],
      ctaLabel: 'Jump to My Journey ↓',
      ctaHref: '#experience'
    },
    recruiter: {
      badge: 'HR & RECRUITER SNAPSHOT',
      headline: 'Hire-ready AI / ML & Python Backend Engineer with verified production impact.',
      copy: 'Currently an Associate JR AI / ML Developer at Vrinsoft Technology (Aug 2025–Present), following Python/Django backend training at Wisenetic Solutions (Jan–Jul 2025). Holds MCA (2025, 7.49 CGPA) & BCA (2023, 7.52 CGPA) plus OpenAI Academy & Google Cloud credentials.',
      highlights: [
        'Base: Ahmedabad · Open to On-Site / Hybrid / Remote',
        'Verified Track Record: Wisenetic → Vrinsoft',
        'Instant PDF Resume & Public Cert Links'
      ],
      ctaLabel: 'Inspect Experience & Education ↓',
      ctaHref: '#experience'
    },
    tech: {
      badge: 'ENGINEERING LEAD & ARCHITECT VIEW',
      headline: 'Stateful LangGraph agents, evaluated RAG, async APIs & safe ML rollouts.',
      copy: 'Daily stack spans FastAPI, Django DRF, Celery + Redis queues, PostgreSQL/PGVector, Qdrant hybrid search + dynamic reranking, and RAGAS/LangSmith/LangFuse telemetry — with shadow V2→V3 evaluations and rollback safeguards in production.',
      highlights: [
        'LangGraph · MCP · OpenAI & Local LLMs',
        'PGVector · Qdrant · Neo4j · Redis',
        'RAGAS · LangSmith · APM · Shadow Eval'
      ],
      ctaLabel: 'Explore Blueprint Workbench & Stack ↓',
      ctaHref: '#workbench-card'
    },
    product: {
      badge: 'PRODUCT IMPACT & AI INTEGRATION',
      headline: 'Turn existing products & websites into smarter, higher-revenue AI platforms.',
      copy: 'Whether embedding AI features into an already-built product (semantic search, personalized recommendations, RAG chat, payment-risk scoring) or building pure AI/ML & full-stack systems from scratch like ShipTrade (CargoFluxx), I focus on measurable user value and business impact.',
      highlights: [
        'Upgrade Existing Products with Revenue-Driving AI',
        'Pure AI Agents, Hybrid RAG & Risk ML Engines',
        'End-to-End Full-Stack Ownership: React + Django / FastAPI'
      ],
      ctaLabel: 'See Shipped AI Systems ↓',
      ctaHref: '#systems'
    }
  };

  global.__VK_DATA = { SYSTEMS, KB_ITEMS, LENS_CONTENT };
})(window);
