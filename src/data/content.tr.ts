import type { EducationItem, ExperienceItem, Project, SkillGroup } from "./types";

export const projects: Project[] = [
  {
    title: "CairnOps",
    subtitle: "Ajan tabanlı sefer planlama",
    summary:
      "Serbest metinle yazılmış bir sefer talebini, altı alan ajanı aracılığıyla rota, hava durumu, ekipman ve güvenlik kararlarına dönüştürür.",
    focus:
      "Koşullu LangGraph yönlendirmesi, Qdrant retrieval, LiteLLM fallback, evaluation ve sıfır maliyet kısıtı altında kurulmuş production benzeri bir GKE ortamında uçtan uca tracing.",
    stack: ["Python", "LangGraph", "Qdrant", "LiteLLM", "Langfuse", "GKE", "Terraform"],
    githubUrl: "https://github.com/Hilalalpak/CairnOps",
    featured: true,
    status: "Geliştiriliyor",
    year: "2026",
    metrics: [
      "Multi-stage build ile runtime imajı 4.7 GB'den 121 MB'a düştü",
      "Eval eşiği: fact coverage ≥ 0.60, risk seviyesi doğruluğu ≥ 0.75 (Ragas + DeepEval)",
      "Koşullu risk yönlendirmeli altı ajanlı LangGraph pipeline'ı",
    ],
  },
  {
    title: "OrbitDecay",
    subtitle: "Uydu düşüş riski platformu",
    summary:
      "On beş servise yayılan, checkpoint'li bir MLOps iş akışıyla uydu düşüş riskini tahmin eder.",
    focus:
      "CPU yükü ağır olan yörünge hesaplamalarını Python'dan Rust ve Polars tabanlı bir hızlandırma katmanına taşır, physics-informed tahminleri FastAPI üzerinden sunar.",
    stack: ["Python", "Rust", "Polars", "TensorFlow", "MLflow", "Prometheus", "Grafana"],
    githubUrl: "https://github.com/Hilalalpak/orbitdecay-mlops",
    featured: true,
    status: "Geliştiriliyor",
    year: "2026",
    metrics: [
      "15 mikroservisi yöneten sekiz aşamalı, checkpoint'li pipeline",
      "CPU yükü ağır yörünge hesaplamaları için Rust + Polars hızlandırma katmanı",
      "FastAPI üzerinden sunulan physics-informed LSTM tahminleme",
    ],
  },
  {
    title: "LinguaGate",
    subtitle: "AI destekli outreach iş akışı",
    summary:
      "Lead alma, zenginleştirme, skorlama, yönlendirme, kişiselleştirilmiş outreach ve CRM takibi için iki günde geliştirilmiş bir prototip.",
    focus:
      "Hızlı bir prototipi tipli state, net ajan sınırları, MLflow deneyleri, Langfuse trace'leri ve küçük bir FastAPI yüzeyiyle izlenebilir tutmak.",
    stack: ["Python", "FastAPI", "LangGraph", "Ollama", "MLflow", "Langfuse", "Streamlit"],
    githubUrl: "https://github.com/Hilalalpak/linguagate-ai-outreach",
    featured: true,
    status: "Vaka analizi",
    year: "2026",
  },
  {
    title: "Therapy Tunes",
    subtitle: "Duyguya duyarlı müzik öneri sistemi",
    summary:
      "Denetimli modeller, kümeleme, sentiment özellikleri ve scrape edilmiş müzik verisiyle ruh haline göre müzik önerir.",
    focus:
      "Birden fazla model ailesini karşılaştırıp sonucu sadece bir notebook'ta bırakmak yerine kullanılabilir bir Streamlit deneyimine dönüştürmek.",
    stack: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "BeautifulSoup", "Streamlit"],
    githubUrl: "https://github.com/Hilalalpak/TherapyTunes",
    featured: false,
    status: "Tamamlandı",
    year: "2024",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Mühendisi",
    org: "Kairu",
    period: "2026 — Devam ediyor",
    type: "Proje bazlı",
    summary:
      "Müşteri kullanım senaryoları için multi-agent sistemler ve uçtan uca LLM uygulamaları tasarlayıp geliştiriyorum, production'a alındıktan sonra güvenilir kalmalarını sağlayan LLMOps pipeline'larını yürütüyorum.",
    featured: true,
  },
  {
    role: "Bağımsız AI/ML Mühendisi",
    org: "Upwork",
    period: "2024 — Devam ediyor",
    type: "Freelance",
    summary:
      "Freelance projelerde RAG pipeline'ları, LLM gateway ve fallback routing, evaluation iş akışları kuruyorum — bunları production'da güvenilir şekilde çalıştırmak için gereken Kubernetes tabanlı deployment ve observability altyapısıyla birlikte.",
    featured: true,
  },
  {
    role: "Data Science Mentor Asistanı",
    org: "Miuul",
    period: "2024 — 2025",
    type: "Mentorluk",
    summary:
      "Data science ve machine learning bootcamp'lerinde destek verdim — öğrencilere MLOps temelleri, production ML iş akışları, proje incelemeleri ve model değerlendirme konularında mentorluk yaptım.",
    featured: false,
  },
  {
    role: "Machine Learning Mentor Asistanı",
    org: "Turkishe Network",
    period: "2024 Yazı",
    type: "Mentorluk",
    summary:
      "Machine learning ve data science kariyerine yeni başlayan kadınlara mentorluk yaptım, katılımcılara proje planlama ve teknik gelişim sürecinde rehberlik ettim.",
    featured: false,
  },
  {
    role: "Fizyoterapist, İşletme Sahibi",
    org: "Zenfiz Clinic",
    period: "2021 — 2025",
    type: "Sağlık",
    summary:
      "Bağımsız bir sağlık kliniği işlettim, klinik süreç optimizasyonuna analitik ve hasta odaklı yaklaşımlar uyguladım — bugün sağlık ve biyomedikal ML sistemleri kurma şeklimi hâlâ şekillendiren bir geçmiş.",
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
    category: "Programlama & Veri",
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
    program: "Veri Analitiği ve Yapay Zeka Uzmanlığı",
    institution: "Yükseköğretim Kurulu (YÖK)",
    period: "2025 — 2026",
  },
  {
    program: "Data Scientist & Machine Learning Bootcamp",
    institution: "Miuul — 5 Aylık Proje Tabanlı Program",
    period: "2024",
  },
  {
    program: "Lisans, Fizyoterapi ve Rehabilitasyon",
    institution: "Muğla Sıtkı Koçman Üniversitesi",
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
