# Sunil Shelke — Generative AI Portfolio & Interactive Resume

An interactive, zero-build portfolio and resume website showcasing Sunil Shelke's completed Generative AI systems, live architecture explorers, guardrail & RAG streaming simulators, and verified evaluation benchmarks.

## Featured Completed GenAI Projects

1. **Secure Agentic Text-to-SQL System with RAG, AI Guardrails & Odoo 19 ERP** (`text2sql-GenAI-RAG`)
   - Dual-engine (`LangChain` + `LlamaIndex`) copilot across Neon Serverless PostgreSQL (~40k orders) & live Odoo 19 ERP
   - 4-layer defense-in-depth guardrails (`InputGuard`, `RetrievalGuard`, `SQLGlot AST + LangGraph HITL`, `OutputGuard`)
   - Measured results: `100%` attack block rate (`40/40`), `0%` PII leakage, `0.975` RAGAS Faithfulness, `95.8%` Table Recall@K
2. **Production-Ready RAG Q&A System** (`RAG-QA`)
   - Async FastAPI + LangChain + Qdrant Cloud + OpenAI `GPT-4o-mini` + RAGAS + LangSmith
   - Automated CI/CD (Ruff, Black, Pytest) -> Non-root Docker -> Amazon ECR -> AWS EC2 (`https://54-91-189-189.sslip.io/`)

## Adding Your Photo & Resume

1. **Photo:** Place your portrait photo at `assets/sunil-photo.jpg` (or update `photoPath` in `js/data.js`). Set `photoReady: true` in `js/data.js`.
2. **Resume PDF:** Place your resume PDF at `assets/Sunil_Shelke_Resume.pdf` and set `resumeReady: true` in `js/data.js`.
3. **Resume Details:** Update `resume.experience`, `resume.education`, and `resume.certifications` in `js/data.js` (or share your resume in chat to auto-populate everything).

## Running Locally

- **Instant preview:** Open `index.html` directly in any modern browser.
- **Local HTTP server (Node):**
  ```powershell
  npx --yes serve C:\Projects\sunil-resume-portfolio
  ```
