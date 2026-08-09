import type { EducationItem, ExperienceItem, Project, SkillGroup } from "./types";

export const projects: Project[] = [
  {
    title: "CairnOps",
    subtitle: "Agentic expedition planning",
    summary:
      "Turns a free-text expedition request into route, weather, equipment and safety decisions through six domain agents.",
    focus:
      "Conditional LangGraph routing, Qdrant retrieval, LiteLLM fallback, evaluation and end-to-end tracing on a production-like GKE setup built under zero-cost constraints.",
    stack: ["Python", "LangGraph", "Qdrant", "LiteLLM", "Langfuse", "GKE", "Terraform"],
    githubUrl: "https://github.com/Hilalalpak/CairnOps",
    featured: true,
    status: "Building",
    year: "2026",
    metrics: [
      "Runtime image cut from 4.7 GB to 121 MB via multi-stage builds",
      "Eval gate: fact coverage ≥ 0.60, risk-level accuracy ≥ 0.75 (Ragas + DeepEval)",
      "Six-agent LangGraph pipeline with conditional risk routing",
    ],
  },
  {
    title: "OrbitDecay",
    subtitle: "Satellite decay risk platform",
    summary:
      "Forecasts satellite decay risk through a checkpointed MLOps workflow spanning fifteen services.",
    focus:
      "Moving CPU-heavy orbital calculations from Python into a Rust and Polars acceleration layer, then serving physics-informed forecasting through FastAPI.",
    stack: ["Python", "Rust", "Polars", "TensorFlow", "MLflow", "Prometheus", "Grafana"],
    githubUrl: "https://github.com/Hilalalpak/orbitdecay-mlops",
    featured: true,
    status: "Building",
    year: "2026",
    metrics: [
      "Eight-phase checkpointed pipeline orchestrating 15 microservices",
      "Rust + Polars acceleration layer for CPU-bound orbital calculations",
      "Physics-informed LSTM forecasting served through FastAPI",
    ],
  },
  {
    title: "LinguaGate",
    subtitle: "AI outreach workflow",
    summary:
      "A two-day prototype for lead intake, enrichment, scoring, routing, personalized outreach and CRM tracking.",
    focus:
      "Keeping a fast prototype inspectable with typed state, clear agent boundaries, MLflow experiments, Langfuse traces and a small FastAPI surface.",
    stack: ["Python", "FastAPI", "LangGraph", "Ollama", "MLflow", "Langfuse", "Streamlit"],
    githubUrl: "https://github.com/Hilalalpak/linguagate-ai-outreach",
    featured: true,
    status: "Case study",
    year: "2026",
  },
  {
    title: "Therapy Tunes",
    subtitle: "Emotion-aware music recommender",
    summary:
      "Recommends music from mood signals using supervised models, clustering, sentiment features and scraped music data.",
    focus:
      "Comparing several model families and turning the result into a usable Streamlit experience rather than stopping at a notebook.",
    stack: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "BeautifulSoup", "Streamlit"],
    githubUrl: "https://github.com/Hilalalpak/TherapyTunes",
    featured: false,
    status: "Completed",
    year: "2024",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Engineer",
    org: "Kairu",
    period: "2026 — Present",
    type: "Project-based",
    summary:
      "Design and build multi-agent systems and end-to-end LLM applications for client use cases and run the LLMOps pipelines that keep them reliable once they're in production.",
    featured: true,
  },
  {
    role: "Independent AI/ML Engineer",
    org: "Upwork",
    period: "2024 — Present",
    type: "Freelance",
    summary:
      "Freelance engagements building RAG pipelines, LLM gateway and fallback routing, and evaluation workflows — plus the Kubernetes-based deployment and observability infrastructure clients need to run them reliably.",
    featured: true,
  },
  {
    role: "Data Science Mentor Assistant",
    org: "Miuul",
    period: "2024 — 2025",
    type: "Mentorship",
    summary:
      "Supported data science and machine learning bootcamps — mentoring learners on MLOps fundamentals, production ML workflows, project reviews and model evaluation.",
    featured: false,
  },
  {
    role: "Machine Learning Mentor Assistant",
    org: "Turkishe Network",
    period: "Summer 2024",
    type: "Mentorship",
    summary:
      "Mentored women entering machine learning and data science careers, guiding participants through project planning and technical development.",
    featured: false,
  },
  {
    role: "Physical Therapist, Owner",
    org: "Zenfiz Clinic",
    period: "2021 — 2025",
    type: "Healthcare",
    summary:
      "Ran an independent healthcare practice, applying analytical and patient-centered approaches to clinical process optimization — the background that now shapes how I build healthcare and biomedical ML systems.",
    featured: true,
  },
];

export const skills: SkillGroup[] = [
  {
    category: "AI & LLMOps",
    items: [
      "Agentic AI",
      "Multi-Agent Systems",
      "LangGraph",
      "LangChain",
      "Advanced RAG",
      "Hybrid Retrieval",
      "Reranking",
      "LiteLLM",
      "Langfuse",
      "OpenTelemetry",
      "Prompt Versioning",
      "Ragas",
      "DeepEval",
      "Qdrant",
      "ChromaDB",
      "FAISS",
      "Ollama",
      "Groq",
    ],
  },
  {
    category: "ML & Data Science",
    items: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "CNN",
      "RNN",
      "LSTM",
      "Physics-Informed LSTM",
      "ResNet",
      "YOLO",
      "Time Series",
      "Survival Analysis",
      "Recommendation Systems",
      "Clustering",
      "A/B Testing",
      "Customer Segmentation",
      "Sentiment Analysis",
    ],
  },
  {
    category: "MLOps & Cloud",
    items: [
      "MLflow",
      "Docker",
      "Kubernetes",
      "GKE",
      "Terraform",
      "Jenkins CI/CD",
      "Prometheus",
      "Grafana",
      "Alertmanager",
      "PostgreSQL",
      "SQLite",
      "MinIO",
      "S3",
      "Nginx",
      "Distributed Systems",
      "Cloud Architecture",
      "Infrastructure as Code",
    ],
  },
  {
    category: "Programming & Data",
    items: [
      "Python",
      "Rust",
      "SQL",
      "Bash",
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "Git",
      "Polars",
      "Pandas",
      "NumPy",
      "ETL",
      "Feature Engineering",
      "Code Optimization",
      "MATLAB",
      "Plotly",
      "Streamlit",
      "Web Scraping",
      "BeautifulSoup",
    ],
  },
];

export const education: EducationItem[] = [
  {
    program: "Data Analysis & AI Specialization",
    institution: "Council of Higher Education",
    period: "2025 — 2026",
  },
  {
    program: "Data Scientist & Machine Learning Bootcamp",
    institution: "Miuul — 5-Month Project-Based Program",
    period: "2024",
  },
  {
    program: "B.Sc., Physiotherapy and Rehabilitation",
    institution: "Muğla Sıtkı Koçman University",
    period: "2015 — 2019",
  },
];

export const certifications: string[] = [
  "Generative AI & Prompt Engineer — Miuul",
  "MLOps VideoCamp — VBO",
  "Deep Learning Specialization — DeepLearning.AI",
  "Complete Docker Course — Udemy",
  "Data Science Specialization — IBM",
];
