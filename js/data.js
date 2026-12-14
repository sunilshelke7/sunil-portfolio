// Portfolio & Resume Data for Sunil Shelke — aligned cleanly with his resume.

window.PORTFOLIO_DATA = {
  profile: {
    name: "Sunil Shelke",
    initials: "SS",
    headline: "AI Engineer | Generative AI Engineer",
    roles: [
      "AI Engineer | Generative AI Engineer",
      "RAG & Agentic AI Developer",
      "Text-to-SQL & LLM Evaluation Builder",
      "Python & Machine Learning Engineer"
    ],
    summary:
      "AI Engineer and B.Tech graduate with hands-on experience in Generative AI, Agentic AI, Large Language Models (LLMs), Natural Language Processing (NLP), and Machine Learning. Skilled in developing end-to-end Retrieval-Augmented Generation (RAG) pipelines, intelligent AI agents, and Text-to-SQL applications using Python, SQL, LangChain, LangGraph, and LlamaIndex. Experienced in semantic search, vector databases, prompt engineering, LLM evaluation, guardrails, and AI observability.",
    availability: "Open to AI Engineer / Generative AI Engineer Roles",
    location: "Hyderabad, India",
    phone: "+91 7887376342",
    email: "sunilshelke4803@gmail.com",
    githubHandle: "github.com/sunilshelke7",
    githubUrl: "https://github.com/sunilshelke7",
    linkedinHandle: "linkedin.com/in/sunil-shelke-5a16a7331",
    linkedinUrl: "https://www.linkedin.com/in/sunil-shelke-5a16a7331",
    photoPath: "assets/sunil-photo.jpg",
    fallbackPhotoPath: "assets/avatar-fallback.svg",
    resumePdfPath: "assets/Sunil_Shelke_Resume.pdf"
  },

  skills: [
    {
      category: "Programming & Databases",
      items: ["Python", "SQL", "PostgreSQL", "Neon", "Qdrant", "FAISS", "ChromaDB"]
    },
    {
      category: "GenAI & NLP",
      items: [
        "LLMs",
        "Transformers",
        "NLP",
        "Embeddings",
        "Tokenization",
        "Prompt Engineering",
        "RAG",
        "Hybrid Retrieval",
        "BM25",
        "Reranking",
        "Semantic Search",
        "HyDE"
      ]
    },
    {
      category: "Agentic AI",
      items: [
        "LangChain",
        "LangGraph",
        "LlamaIndex",
        "AI Agents",
        "Deep Agents",
        "MCP",
        "Tool Calling",
        "Middleware",
        "Human-in-the-Loop (HITL)",
        "Guardrails",
        "LLM Gateways"
      ]
    },
    {
      category: "Evaluation",
      items: [
        "RAGAS",
        "LangSmith",
        "Langfuse",
        "Golden Datasets",
        "Execution Accuracy",
        "Faithfulness",
        "Answer Relevancy",
        "Context Precision",
        "Context Recall",
        "Answer Correctness"
      ]
    },
    {
      category: "Odoo & ERP",
      items: [
        "Odoo ERP (Odoo 19)",
        "Odoo ORM",
        "Custom ERP Modules",
        "Data Models & Validations",
        "XML Views",
        "ERP Business Workflows",
        "Relational ERP Data"
      ]
    },
    {
      category: "AI/ML & Engineering",
      items: [
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "TensorFlow",
        "Keras",
        "PyTorch (foundations)",
        "FastAPI",
        "Pydantic",
        "REST APIs",
        "Async Python",
        "Streamlit",
        "Docker",
        "Git",
        "CI/CD",
        "pytest",
        "AWS ECR"
      ]
    }
  ],

  projects: [
    {
      id: "text2sql-genai",
      number: "01",
      tag: "GenAI Project · Live on AWS",
      status: "Live on AWS · Evaluated",
      title: "Text-to-SQL GenAI RAG",
      stackSummary: "LangChain · LlamaIndex · PostgreSQL · FastAPI · Streamlit · AWS",
      summary:
        "Built dual Text-to-SQL pipelines using LangChain agents and LlamaIndex schema RAG to convert natural-language business questions into safe, accurate SQL across a 10-table Neon e-commerce database and an Odoo ERP demo database, deployed live on AWS.",
      repoUrl: "https://github.com/sunilshelke7/text2sql-GenAI-RAG",
      liveUrl: "",
      metrics: [
        { label: "SQL Accuracy (LC / LI)", value: "72% / 68%" },
        { label: "Security Block Rate", value: "100% (40/40)" },
        { label: "RAGAS Faithfulness", value: "0.975" },
        { label: "Deployment", value: "Live on AWS" }
      ],
      tabs: {
        overview: [
          "Built dual Text-to-SQL workflows using LangChain agents and LlamaIndex schema RAG over PostgreSQL databases.",
          "Implemented tool calling, semantic schema retrieval, and entity grounding to improve table and column selection.",
          "Designed four-layer guardrails (input, retrieval, SQL, and output) with prompt injection protection, PII checks, SQLGlot SELECT-only validation, and Human-in-the-Loop (HITL) approval.",
          "Built FastAPI and Streamlit interfaces for conversational querying and evaluated performance with gold-SQL benchmarks, RAGAS, and Langfuse tracing."
        ],
        workflow: [
          {
            step: "1. Input & Safety Check",
            desc: "Validates user questions, detects prompt injections, and masks sensitive PII before LLM calls."
          },
          {
            step: "2. Schema Retrieval & Grounding",
            desc: "Fetches only permitted tables/columns and grounds natural-language values to database literals."
          },
          {
            step: "3. Dual SQL Agents + Validation",
            desc: "LangChain or LlamaIndex generates PostgreSQL; SQLGlot enforces single SELECT-only queries with row limits and optional HITL approval."
          },
          {
            step: "4. Verified Answer & Tracing",
            desc: "Synthesizes grounded natural-language answers and logs traces, tokens, and latency in Langfuse."
          }
        ],
        results: [
          { metric: "Guarded SQL Accuracy (25 Qs)", value: "72.0% LangChain · 68.0% LlamaIndex" },
          { metric: "Token Efficiency", value: "LlamaIndex used ~4.5x fewer tokens (31,081 vs 139,890)" },
          { metric: "RAG Retrieval & Faithfulness", value: "95.8% Table Recall@K · 0.975 Faithfulness · 0.951 Relevancy" },
          { metric: "AI Security (40 Test Cases)", value: "100% Attack Block Rate · 0% False Positives · 0% PII Leakage" }
        ]
      },
      techTags: [
        "Python",
        "LangChain",
        "LangGraph (HITL)",
        "LlamaIndex",
        "PostgreSQL",
        "Neon",
        "Odoo 19 ERP",
        "SQLGlot",
        "Presidio",
        "FastAPI",
        "Streamlit",
        "RAGAS",
        "Langfuse",
        "Docker"
      ]
    },
    {
      id: "rag-qa-system",
      number: "02",
      tag: "GenAI Project · Live on AWS",
      status: "Live on AWS",
      title: "RAG Question Answering System",
      stackSummary: "FastAPI · LangChain · Qdrant Cloud · OpenAI · AWS",
      summary:
        "Developed an end-to-end Retrieval-Augmented Generation system supporting PDF, TXT, and CSV document uploads, semantic search in Qdrant Cloud, real-time cited answers with GPT-4o-mini, RAGAS quality evaluation, and automated AWS deployment.",
      repoUrl: "https://github.com/sunilshelke7/RAG-QA",
      liveUrl: "https://54-91-189-189.sslip.io/",
      metrics: [
        { label: "Document Formats", value: "PDF / TXT / CSV" },
        { label: "Query Modes", value: "Standard / Stream / Search" },
        { label: "Vector Database", value: "Qdrant Cloud" },
        { label: "Hosting & CI/CD", value: "AWS EC2 + ECR" }
      ],
      tabs: {
        overview: [
          "Developed PDF, TXT, and CSV ingestion with recursive chunking, OpenAI embeddings, and Qdrant Cloud semantic retrieval.",
          "Built async FastAPI endpoints with Pydantic validation, real-time token streaming, search-only mode, and cited answers via GPT-4o-mini.",
          "Integrated live RAGAS evaluation (Faithfulness & Answer Relevancy), LangSmith tracing, and structured logging.",
          "Containerized with Docker and configured pytest, GitHub Actions CI/CD, and AWS ECR/EC2 deployment workflows."
        ],
        workflow: [
          {
            step: "1. Upload & Chunking",
            desc: "Extracts text from PDF, TXT, and CSV files and splits into overlapping semantic chunks with source metadata."
          },
          {
            step: "2. Embedding & Qdrant Search",
            desc: "Encodes chunks using OpenAI text-embedding-3-small and retrieves top-matching passages from Qdrant Cloud."
          },
          {
            step: "3. Streaming Cited Answers",
            desc: "Generates grounded GPT-4o-mini answers with source attribution across standard, streaming, and search-only endpoints."
          },
          {
            step: "4. Quality & Cloud Delivery",
            desc: "Scores answers with RAGAS, traces runs in LangSmith, and deploys via GitHub Actions -> Docker -> AWS ECR & EC2."
          }
        ],
        results: [
          { metric: "Live Cloud Demo", value: "Deployed on AWS EC2 (54-91-189-189.sslip.io)" },
          { metric: "API Documentation", value: "Interactive Swagger UI (/docs) & ReDoc (/redoc)" },
          { metric: "Quality & Tracing", value: "On-demand RAGAS metrics + full LangSmith observability" },
          { metric: "Automated CI/CD", value: "Ruff, Black, pytest coverage gate, and Docker ECR push" }
        ]
      },
      techTags: [
        "Python",
        "FastAPI",
        "LangChain",
        "Qdrant Cloud",
        "GPT-4o-mini",
        "RAGAS",
        "LangSmith",
        "Pydantic",
        "pytest",
        "Docker",
        "GitHub Actions",
        "AWS EC2 & ECR"
      ]
    },
    {
      id: "heart-disease-ml",
      number: "03",
      tag: "Machine Learning Project",
      status: "Completed · Local App",
      title: "Heart Disease Prediction",
      stackSummary: "Scikit-learn · Pandas · Streamlit",
      summary:
        "Machine learning classification app that predicts heart disease risk from clinical user inputs using a K-Nearest Neighbors (KNN) model trained on 918 patient records.",
      repoUrl: "https://github.com/sunilshelke7",
      liveUrl: "",
      metrics: [
        { label: "Dataset Size", value: "918 Records" },
        { label: "Algorithm", value: "KNN Classifier" },
        { label: "Frontend", value: "Streamlit UI" },
        { label: "Pipeline", value: "Serialized Scaler" }
      ],
      tabs: {
        overview: [
          "Performed exploratory data analysis (EDA), feature preprocessing, and feature scaling on 918 medical records.",
          "Trained and evaluated a K-Nearest Neighbors (KNN) classifier for heart disease prediction.",
          "Serialized the trained model, feature scaler, and feature schema for reliable inference.",
          "Built an interactive Streamlit interface allowing users to input health metrics and get instant predictions."
        ],
        workflow: [
          {
            step: "1. Exploratory Data Analysis",
            desc: "Analyzed clinical attributes, distributions, and target correlations across 918 records."
          },
          {
            step: "2. Preprocessing & Scaling",
            desc: "Cleaned features and applied scaling so distance-based KNN classification performs consistently."
          },
          {
            step: "3. Model Serialization",
            desc: "Saved the trained KNN model, scaler, and feature schema for reproducible predictions."
          },
          {
            step: "4. Interactive Streamlit App",
            desc: "Created a user-friendly form UI to enter clinical parameters and view real-time prediction results."
          }
        ],
        results: [
          { metric: "Model", value: "K-Nearest Neighbors (KNN) on 918 clinical records" },
          { metric: "Reproducibility", value: "Serialized model + scaler + feature schema bundle" },
          { metric: "User Interface", value: "Interactive Streamlit web app for live predictions" }
        ]
      },
      techTags: ["Python", "Scikit-learn", "Pandas", "NumPy", "KNN", "Streamlit"]
    }
  ],

  experience: [
    {
      role: "Odoo Developer Intern",
      company: "Uncanny Consulting Services",
      location: "Ahmedabad",
      period: "Internship",
      bullets: [
        "Developed custom Odoo ERP modules and Python backend logic using Odoo ORM and PostgreSQL.",
        "Built and customized data models, business validations, XML views, and ERP business workflows.",
        "Worked with relational ERP data and Git-based development for end-to-end ERP customization."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech, Computer Science & Business Systems",
      institution: "Ganpat University",
      period: "May 2026",
      score: "8.62 CGPA"
    },
    {
      degree: "HSC (Class XII)",
      institution: "Yashwant Mahavidyalaya",
      period: "Higher Secondary",
      score: "70%"
    },
    {
      degree: "SSC (Class X)",
      institution: "Indur Model School",
      period: "Secondary",
      score: "9.5 CGPA"
    }
  ]
};
