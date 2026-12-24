import {
  Skill,
  Experience,
  Education,
  Certification,
  Project,
  Profile,
  Service,
  TelemetryMetric,
  PipelineNode,
  SpecializationPillar
} from "./types";

export const initialProfile: Profile = {
  name: "Moustafa Hany Azab",
  alias: "Hany Zamlkawy",
  role: "Software & Data Engineering",
  mission:
    "Architecting resilient distributed software systems, high-throughput ETL data pipelines, and intelligent AI automation workflows from zero to production.",
  phone: "01228494191",
  email: "moustfahhany5@gmail.com",
  location: "Alexandria, Egypt",
  portfolioUrl: "https://hany-s-world-597716960036.europe-west2.run.app/",
  githubUrl: "https://github.com/Hany-Zamalkawy",
  linkedinUrl: "https://www.linkedin.com/in/moustafa-hany-azab-4550692b9/?skipRedirect=true",
  focus: [
    "Full-Stack Engineering (Sprints / ITIDA)",
    "Data Engineering & Lakehouse Pipelines (DEPI R5)",
    "Applied ML & Competitive Modeling (UTokyo GCI)",
    "AI Systems, Claude API & MCP (FlyRank AI)"
  ],
  affiliations: [
    "Sprints (ITIDA Train to Hire)",
    "The University of Tokyo (GCI World / Matsuo-Iwasawa Lab)",
    "FlyRank AI",
    "DEPI (Batch R5)",
    "NTI",
    "ITIDA Gigs",
    "GDG On Campus CIC / DataCamp",
    "Anthropic",
    "AWS / Udacity",
    "McKinsey.org",
    "IBM",
    "PathLine",
    "iCareer",
    "eYouth"
  ],
  bio: "I am Moustafa Hany Azab (known professionally as Hany Zamlkawy), a Business Information Systems student specializing in Full-Stack Software Engineering, Data Engineering, and Applied AI Systems. Across hands-on apprenticeships and programs with Sprints (ITIDA Train to Hire), FlyRank AI, DEPI Batch R5, The University of Tokyo (Matsuo-Iwasawa Lab GCI World), NTI, and IBM, I architect production-ready APIs, medallion data warehouses (dbt, Airflow, PostgreSQL/pgvector, Spark), and LLM-powered workflows where business operations and resilient engineering converge.",
  heroBio:
    "Architecting resilient distributed software systems, high-throughput ETL data pipelines, and intelligent AI automation workflows from zero to production."
};

export const telemetryMetrics: TelemetryMetric[] = [
  { value: "99.9%", metric: "99.9%", label: "Pipeline SLA", labelEn: "Pipeline SLA", labelAr: "مستوى خدمة خط الأنابيب (SLA)", sublabel: "Zero Data Loss Schema" },
  { value: "<120ms", metric: "<120ms", label: "Endpoint Latency", labelEn: "Endpoint Latency", labelAr: "كمون نقاط النهاية", sublabel: "p99 Ingestion Target" },
  { value: "SOLID", metric: "SOLID", label: "Clean Architecture", labelEn: "Clean Architecture", labelAr: "معمارية برمجية نقية", sublabel: "Strict Modularity" },
  { value: "DEPI · UTokyo", metric: "DEPI · UTokyo", label: "Verified Tracks", labelEn: "Verified Tracks", labelAr: "مسارات معتمدة دولياً", sublabel: "Sprints · DEPI · GCI World" }
];

export const specializationPillars: SpecializationPillar[] = [
  {
    id: "pillar-se",
    pillarNumber: "Pillar I",
    title: "Software Engineering",
    titleEn: "Pillar I: Software Engineering",
    titleAr: "الركيزة الأولى: هندسة البرمجيات",
    subtitle: "Modern Web & Distributed APIs",
    subtitleEn: "Modern Web & Distributed APIs",
    subtitleAr: "الويب الحديث وواجهات البرمجة الموزعة",
    badge: "Production",
    description:
      "Robust frontend & backend architectures designed around DRY principles, microservices cohesion, strict typing, containerized APIs, and bilingual RTL/LTR UX.",
    descriptionEn:
      "Robust frontend & backend architectures designed around DRY principles, microservices cohesion, strict typing, containerized APIs, and bilingual RTL/LTR UX.",
    descriptionAr:
      "معماريات فرونت إند وباك إند قوية ومبنية وفق مبادئ DRY، وتماسك الخدمات المصغرة، والأنماط الصارمة، وواجهات APIs المعبأة بالحاويات وتجربة ثنائية اللغة.",
    technologies: [
      "React 19",
      "TypeScript",
      "JavaScript (ESNext)",
      "Redux Toolkit",
      "React Flow",
      "Node.js & Express",
      "FastAPI",
      "Flask",
      "Supabase Auth",
      "Swagger / OpenAPI",
      "Docker",
      "Tailwind CSS"
    ],
    tags: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "React Flow",
      "Node.js & Express",
      "FastAPI",
      "Flask",
      "Supabase Auth",
      "Swagger / OpenAPI",
      "Docker",
      "Tailwind CSS",
      "SOLID Architecture"
    ],
    iconName: "layers",
    icon: "layers",
    accentColor: "emerald"
  },
  {
    id: "pillar-data-ai",
    pillarNumber: "Pillar II",
    title: "Data & AI Systems",
    titleEn: "Pillar II: Data & AI Systems",
    titleAr: "الركيزة الثانية: أنظمة البيانات والذكاء الاصطناعي",
    subtitle: "Warehouses, ML Pipelines & LLMs",
    subtitleEn: "Warehouses, ML Pipelines & LLMs",
    subtitleAr: "مستودعات البيانات، تعلم الآلة ونماذج LLMs",
    badge: "Scalable",
    description:
      "Medallion ETL/ELT orchestration, Star/Snowflake & SCD2 warehousing, gradient-boosted ML pipelines, pgvector RAG retrieval, and Anthropic Claude / MCP agent workflows.",
    descriptionEn:
      "Medallion ETL/ELT orchestration, Star/Snowflake & SCD2 warehousing, gradient-boosted ML pipelines, pgvector RAG retrieval, and Anthropic Claude / MCP agent workflows.",
    descriptionAr:
      "تنسيق خطوط ETL/ELT بنمط الميداليون، ونمذجة Star/Snowflake وSCD2، وخطوط تعلم الآلة المتقدمة، والبحث الدلالي RAG عبر pgvector، ووكلاء Claude وMCP.",
    technologies: [
      "Python 3.12",
      "PostgreSQL 16 & pgvector",
      "dbt",
      "Apache Airflow",
      "Apache Spark & Hadoop",
      "Star / Snowflake & SCD2",
      "CatBoost & XGBoost",
      "Pandas & NumPy",
      "Power BI",
      "Anthropic Claude & MCP",
      "Vertex AI & Bedrock",
      "Tesseract OCR & RAG"
    ],
    tags: [
      "Python 3.12",
      "PostgreSQL & pgvector",
      "dbt",
      "Apache Airflow",
      "Apache Spark & Hadoop",
      "Star / Snowflake & SCD2",
      "CatBoost & XGBoost",
      "Pandas & NumPy",
      "Power BI",
      "Anthropic Claude & MCP",
      "Vertex AI & Bedrock",
      "Tesseract OCR & RAG"
    ],
    iconName: "database",
    icon: "database",
    accentColor: "teal"
  }
];

export const pipelineNodes: PipelineNode[] = [
  {
    id: "node-1",
    step: "01",
    stepNumber: "01",
    stepName: "INGESTION",
    categoryEn: "INGESTION",
    categoryAr: "الاستيعاب والتدفق",
    title: "Data Sources",
    nameEn: "Data Sources",
    nameAr: "مصادر البيانات",
    description: "APIs, Webhooks, PDFs/OCR & Streams",
    descriptionEn: "APIs, Webhooks, PDFs/OCR & Streams",
    descriptionAr: "واجهات برمجية، خطافات الويب، مستندات OCR والتدفقات",
    metric: "15k events/sec",
    metricEn: "15k events/sec",
    metricAr: "١٥ ألف حدث/ثانية",
    metricLabel: "Throughput",
    iconName: "input",
    icon: "input",
    details: [
      "REST, Scraping & Webhook Ingestion",
      "Tesseract OCR & Document Parsing",
      "Cloud Object Storage Staging",
      "Pre-Ingestion Contract Validation"
    ]
  },
  {
    id: "node-2",
    step: "02",
    stepNumber: "02",
    stepName: "COMPUTE",
    categoryEn: "COMPUTE",
    categoryAr: "المعالجة والتحويل",
    title: "Airflow, dbt & Spark",
    nameEn: "Airflow, dbt & Spark",
    nameAr: "Airflow و dbt و Spark",
    description: "Medallion transforms & SCD2 models",
    descriptionEn: "Medallion transforms & SCD2 models",
    descriptionAr: "تحويلات الميداليون ونماذج Star/SCD2",
    metric: "dbt · Airflow · Spark",
    metricEn: "dbt · Airflow · Spark",
    metricAr: "محركات dbt و Airflow و Spark",
    metricLabel: "Engine",
    iconName: "transform",
    icon: "transform",
    details: [
      "Apache Airflow DAG Orchestration",
      "dbt Star-Schema & SCD2 Temporal Models",
      "Apache Spark & Polars Vectorized ETL",
      "Automated Schema Quality Assertions"
    ]
  },
  {
    id: "node-3",
    step: "03",
    stepNumber: "03",
    stepName: "PERSISTENCE",
    categoryEn: "PERSISTENCE",
    categoryAr: "التخزين والاستدامة",
    title: "Warehouse & pgvector",
    nameEn: "Warehouse & pgvector",
    nameAr: "مستودع البيانات و pgvector",
    description: "PostgreSQL 16 + Vector Embeddings",
    descriptionEn: "PostgreSQL 16 + Vector Embeddings",
    descriptionAr: "قواعد بيانات PostgreSQL 16 + التضمينات المتجهة",
    metric: "Relational + RAG",
    metricEn: "Relational + RAG",
    metricAr: "تخزين علائقي + RAG",
    metricLabel: "Storage Strategy",
    iconName: "database",
    icon: "database",
    details: [
      "PostgreSQL 16 ACID & Star/Snowflake Tables",
      "pgvector Semantic Retrieval Indices",
      "SQLite & Cloud Lake Staging Tiers",
      "Automated Snapshot & Versioning"
    ]
  },
  {
    id: "node-4",
    step: "04",
    stepNumber: "04",
    stepName: "SERVICES",
    categoryEn: "SERVICES",
    categoryAr: "الخدمات والواجهات",
    title: "FastAPI & Express",
    nameEn: "FastAPI & Express",
    nameAr: "خدمات FastAPI و Express",
    description: "Auth, RAG endpoints & MCP tools",
    descriptionEn: "Auth, RAG endpoints & MCP tools",
    descriptionAr: "المصادقة، نقاط RAG وأدوات MCP",
    metric: "<40ms Latency",
    metricEn: "<40ms Latency",
    metricAr: "كمون استجابة أقل من ٤٠ms",
    metricLabel: "Target p99",
    iconName: "api",
    icon: "api",
    details: [
      "Async FastAPI & Node/Express Microservices",
      "Supabase Auth, JWT & OpenAPI/Swagger",
      "Anthropic Claude API & MCP Orchestration",
      "Inngest Durable Background Workflows"
    ]
  },
  {
    id: "node-5",
    step: "05",
    stepNumber: "05",
    stepName: "CLIENT",
    categoryEn: "CLIENT",
    categoryAr: "واجهة المستخدم للعميل",
    title: "React & BI Clients",
    nameEn: "React & BI Clients",
    nameAr: "واجهات React و Power BI",
    description: "RTL/LTR dashboards & visual flows",
    descriptionEn: "RTL/LTR dashboards & visual flows",
    descriptionAr: "لوحات تحكم ثنائية اللغة وتدفقات تفاعلية",
    metric: "60 FPS Responsive",
    metricEn: "60 FPS Responsive",
    metricAr: "استجابة كاملة بمعدل 60 FPS",
    metricLabel: "Render Target",
    iconName: "devices",
    icon: "devices",
    details: [
      "React 19 + TypeScript + Tailwind CSS v4",
      "React Flow Visual Workflow Canvas",
      "Power BI Executive Dashboards",
      "Bilingual EN/AR (LTR/RTL) Accessibility"
    ]
  }
];

export const skillsData: Skill[] = [
  // Languages
  { name: "Python", canonicalKey: "python", category: "Languages", matchTokens: ["python"] },
  { name: "TypeScript", canonicalKey: "typescript", category: "Languages", matchTokens: ["typescript", "ts"] },
  { name: "JavaScript", canonicalKey: "javascript", category: "Languages", matchTokens: ["javascript", "esnext"] },
  { name: "SQL", canonicalKey: "sql", category: "Languages", matchTokens: ["sql", "postgresql", "sqlite"] },
  { name: "HTML5", canonicalKey: "html5", category: "Languages", matchTokens: ["html", "html5"] },
  { name: "CSS3", canonicalKey: "css3", category: "Languages", matchTokens: ["css", "css3"] },

  // Front-End
  { name: "React 19", canonicalKey: "react", category: "Front-End", matchTokens: ["react", "react.js", "react 18", "react 19"] },
  { name: "Redux Toolkit", canonicalKey: "redux-toolkit", category: "Front-End", matchTokens: ["redux", "redux toolkit"] },
  { name: "React Flow", canonicalKey: "react-flow", category: "Front-End", matchTokens: ["react flow"] },
  { name: "Tailwind CSS", canonicalKey: "tailwind", category: "Front-End", matchTokens: ["tailwind"] },
  { name: "Vite", canonicalKey: "vite", category: "Front-End", matchTokens: ["vite"] },
  { name: "Bilingual RTL/LTR UI", canonicalKey: "rtl-ui", category: "Front-End", matchTokens: ["rtl", "editorial ui", "responsive"] },

  // Back-End
  { name: "Node.js", canonicalKey: "nodejs", category: "Back-End", matchTokens: ["node.js", "node"] },
  { name: "Express.js", canonicalKey: "express", category: "Back-End", matchTokens: ["express", "express.js"] },
  { name: "FastAPI", canonicalKey: "fastapi", category: "Back-End", matchTokens: ["fastapi"] },
  { name: "Flask", canonicalKey: "flask", category: "Back-End", matchTokens: ["flask"] },
  { name: "Inngest", canonicalKey: "inngest", category: "Back-End", matchTokens: ["inngest"] },
  { name: "Supabase Auth", canonicalKey: "supabase-auth", category: "Back-End", matchTokens: ["supabase", "supabase auth"] },
  { name: "Swagger / OpenAPI", canonicalKey: "swagger", category: "Back-End", matchTokens: ["swagger", "openapi"] },
  { name: "REST APIs", canonicalKey: "rest-apis", category: "Back-End", matchTokens: ["rest", "api", "streaming apis"] },

  // Data Engineering
  { name: "PostgreSQL", canonicalKey: "postgresql", category: "Data Engineering", matchTokens: ["postgres", "postgresql", "postgresql 16"] },
  { name: "SQLite", canonicalKey: "sqlite", category: "Data Engineering", matchTokens: ["sqlite"] },
  { name: "dbt", canonicalKey: "dbt", category: "Data Engineering", matchTokens: ["dbt"] },
  { name: "Apache Airflow", canonicalKey: "airflow", category: "Data Engineering", matchTokens: ["airflow", "apache airflow"] },
  { name: "Apache Spark", canonicalKey: "spark", category: "Data Engineering", matchTokens: ["spark", "apache spark"] },
  { name: "Hadoop", canonicalKey: "hadoop", category: "Data Engineering", matchTokens: ["hadoop"] },
  { name: "Star / Snowflake Schema", canonicalKey: "star-schema", category: "Data Engineering", matchTokens: ["star", "snowflake", "data modeling"] },
  { name: "SCD2", canonicalKey: "scd2", category: "Data Engineering", matchTokens: ["scd2"] },
  { name: "Power BI", canonicalKey: "power-bi", category: "Data Engineering", matchTokens: ["power bi", "visualization"] },
  { name: "Pandas", canonicalKey: "pandas", category: "Data Engineering", matchTokens: ["pandas"] },
  { name: "NumPy", canonicalKey: "numpy", category: "Data Engineering", matchTokens: ["numpy"] },
  { name: "ETL / ELT Pipelines", canonicalKey: "etl", category: "Data Engineering", matchTokens: ["etl", "elt", "pipeline", "data pipelines"] },

  // Cloud & AI
  { name: "Model Context Protocol (MCP)", canonicalKey: "mcp", category: "Cloud & AI", matchTokens: ["mcp", "model context protocol"] },
  { name: "Anthropic Claude API", canonicalKey: "claude", category: "Cloud & AI", matchTokens: ["claude", "anthropic"] },
  { name: "RAG", canonicalKey: "rag", category: "Cloud & AI", matchTokens: ["rag"] },
  { name: "pgvector", canonicalKey: "pgvector", category: "Cloud & AI", matchTokens: ["pgvector"] },
  { name: "CatBoost", canonicalKey: "catboost", category: "Cloud & AI", matchTokens: ["catboost"] },
  { name: "XGBoost", canonicalKey: "xgboost", category: "Cloud & AI", matchTokens: ["xgboost"] },
  { name: "Tesseract OCR", canonicalKey: "tesseract", category: "Cloud & AI", matchTokens: ["tesseract", "ocr"] },
  { name: "OpenCV", canonicalKey: "opencv", category: "Cloud & AI", matchTokens: ["opencv"] },
  { name: "Vertex AI", canonicalKey: "vertex-ai", category: "Cloud & AI", matchTokens: ["vertex"] },
  { name: "Amazon Bedrock", canonicalKey: "bedrock", category: "Cloud & AI", matchTokens: ["bedrock"] },
  { name: "Google Cloud Run", canonicalKey: "cloud-run", category: "Cloud & AI", matchTokens: ["cloud run", "gcp", "cloud"] },

  // Tools
  { name: "Docker", canonicalKey: "docker", category: "Tools", matchTokens: ["docker"] },
  { name: "Git & GitHub", canonicalKey: "git", category: "Tools", matchTokens: ["git", "github"] },
  { name: "GitHub Copilot", canonicalKey: "copilot", category: "Tools", matchTokens: ["copilot"] },
  { name: "Jupyter", canonicalKey: "jupyter", category: "Tools", matchTokens: ["jupyter"] },
  { name: "n8n Automation", canonicalKey: "n8n", category: "Tools", matchTokens: ["n8n", "automation"] }
];

export const experiencesData: Experience[] = [
  {
    id: "exp-sprints-fullstack",
    period: "Dec 2026 — Present",
    role: "Full-Stack Development Trainee — Sprints (Apprenticeship / ITIDA Train to Hire)",
    company: "Sprints · ITIDA Train to Hire · Egypt (Remote)",
    isActive: true,
    bullets: [
      "Selected for the intensive ITIDA Train to Hire apprenticeship powered by Sprints, focused on production-grade full-stack software engineering.",
      "Architecting scalable end-to-end full-stack web applications, integrating resilient backend APIs and relational databases with modern React/TypeScript frontend interfaces.",
      "Applying clean modular architecture, version-controlled agile workflows, and deployment best practices across sprint deliverables."
    ],
    skillsUsed: ["React 19", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Git"]
  },
  {
    id: "exp-flyrank-frontend",
    period: "Oct 2026 — Present (3 mos)",
    role: "Front-end AI Engineering",
    company: "FlyRank AI · Chicago, Illinois, United States (Remote)",
    isActive: true,
    bullets: [
      "Architecting high-performance, pixel-perfect user interfaces engineered specifically for complex LLM workflows, visual branching studios (React Flow), and AI-driven applications.",
      "Integrating asynchronous backend AI APIs and streaming endpoints to dynamically render real-time model outputs and execution logs into scalable UI components.",
      "Optimizing frontend state management and client-side rendering latency to ensure seamless, responsive user experiences across interactive AI tools."
    ],
    skillsUsed: ["React.js", "TypeScript", "React Flow", "Tailwind CSS", "Streaming APIs", "LLM Workflows"]
  },
  {
    id: "exp-depi",
    period: "Jul 2026 — Dec 2026 (6 mos — Completed)",
    role: "Data Engineer",
    company: "Digital Egypt Pioneers Initiative (DEPI), Batch R5 · Alexandria, Egypt",
    bullets: [
      "Completed the 6-month intensive Data Engineering specialization (Batch R5), delivering the end-to-end Bawsalat Al-Adl graduation data warehouse & RAG platform.",
      "Engineered Big Data and analytical workflows spanning Apache Spark, Hadoop, dbt, Apache Airflow, Star/Snowflake Schema modeling with SCD2 versioning, Power BI dashboards, and cloud data workflows.",
      "Delivered 3 approved Freelance Yard client gigs (ATELIER VÉLIN editorial page, Amazon/Noon automated scraping pipeline, and customer orders preprocessing pipeline)."
    ],
    skillsUsed: [
      "Python",
      "Apache Spark",
      "Hadoop",
      "dbt",
      "Apache Airflow",
      "Star / Snowflake Schema",
      "SCD2",
      "Power BI",
      "PostgreSQL",
      "ETL / ELT"
    ]
  },
  {
    id: "exp-flyrank-backend",
    period: "Jun 2026 — Oct 2026 (5 mos)",
    role: "Backend AI Engineering",
    company: "FlyRank AI · Chicago, Illinois, United States (Remote)",
    bullets: [
      "Completed 42 hands-on engineering assignments plus a final Capstone Project focused on AI backend architectures, Anthropic Claude frameworks, and Model Context Protocol (MCP) integrations.",
      "Engineered containerized REST APIs and authentication backends (FastAPI + PostgreSQL + Docker, Node.js/Express + Supabase Auth) powering generative engine optimization (GEO) and AI discovery workflows.",
      "Collaborated with remote engineering teams to build durable orchestration pipelines (Inngest) and strict-schema LLM integrations."
    ],
    skillsUsed: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Anthropic Claude API",
      "Model Context Protocol (MCP)",
      "PostgreSQL",
      "Supabase Auth",
      "Docker",
      "Inngest"
    ]
  },
  {
    id: "exp-nti",
    period: "Aug 2026 — Sep 2026 (2 mos)",
    role: "Python Developer",
    company: "National Telecommunication Institute (NTI) · NTI & ITIDA Summer Training Program",
    bullets: [
      "Built Python-based backend solutions (including Project FarmFlow) and optimized application performance during the NTI & ITIDA Summer Training Program.",
      "Applied modern software architecture principles to real-world deliverables, complementing Full-Stack and Data Engineering workflows."
    ],
    skillsUsed: ["Python", "Flask", "Software Architecture", "REST APIs", "Git"]
  },
  {
    id: "exp-kanz-hackathon",
    period: "Jul 2026",
    role: "Participant – Kanz AI Training Hackathon",
    company: "Kanz AI",
    bullets: [
      "Engineered AI prototypes with ML frameworks and generative AI, designing backend logic and scalable architecture under hackathon deadlines."
    ],
    skillsUsed: ["Generative AI", "Python", "Backend Logic", "Architecture"]
  },
  {
    id: "exp-pathline",
    period: "Feb 2026 — Jul 2026 (6 mos)",
    role: "Web Development Intern",
    company: "PathLine Training Academy · Cairo, Egypt",
    bullets: [
      "Built responsive production frontend projects applying semantic HTML5, modular CSS3, JavaScript, and high-performance Lighthouse engineering."
    ],
    skillsUsed: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
  },
  {
    id: "exp-itida",
    period: "Mar 2026 — Jun 2026 (4 mos)",
    role: "itida+gigs Freelance",
    company: "ITIDA Gigs · Giza, Al Jizah, Egypt",
    bullets: [
      "Completed the ITIDA Gigs Freelance Qualification Program, bridging BIS academic foundations with client-ready web and data engineering deliverables."
    ],
    skillsUsed: ["React.js", "JavaScript", "Client Deliverables", "Web Development"]
  },
  {
    id: "exp-icareer",
    period: "Nov 2025 — Dec 2025 (2 mos)",
    role: "Tech for Non-Techies Training (Digital Tools, Automation & AI)",
    company: "iCareer · Alexandria, Egypt",
    bullets: [
      "Mastered workflow automation, digital tooling, and applied AI integration to streamline operations and strengthen backend system thinking."
    ],
    skillsUsed: ["n8n Automation", "AI Tools", "Digital Workflows"]
  }
];

export const educationData: Education[] = [
  {
    id: "edu-tokyo",
    degree: "Global Creative Leaders (GCI World) — Data Science & AI Program",
    school: "The University of Tokyo (Matsuo-Iwasawa Lab)",
    period: "Sep 2026 — Present",
    highlights: [
      "Python data stack (NumPy, Pandas, Matplotlib), SQL querying, and ML fundamentals.",
      "Competitive modeling on Home Credit Default Risk (CatBoost) & Telecom Churn Retention (XGBoost)."
    ]
  },
  {
    id: "edu-bis",
    degree: "Bachelor of Business Information Systems (BIS)",
    school: "Aboukir High Institutes · Alexandria, Egypt",
    period: "Sep 2025 — May 2029",
    highlights: [
      "Active in student tech & AI leadership initiatives alongside applied systems analysis.",
      "Focused on relational database design, enterprise software architecture, and BI workflows."
    ]
  },
  {
    id: "edu-vc",
    degree: "Higher National Diploma",
    school: "Victoria College, Alexandria City · Alexandria, Egypt",
    period: "Sep 2010 — Aug 2025",
    highlights: [
      "Completed secondary diploma with strong foundations in mathematics, analytical reasoning, and English fluency."
    ]
  }
];

export const certificationsData: Certification[] = [
  // AI & Anthropic
  {
    id: "cert-flyrank-be-ai",
    name: "Backend AI Engineering",
    issuer: "FlyRank AI",
    date: "Oct 2026",
    credentialId: "FR-D11-05560-173CE",
    category: "AI & Anthropic"
  },
  {
    id: "cert-flyrank-ai-fluency",
    name: "AI Fluency",
    issuer: "FlyRank AI",
    date: "Oct 2026",
    credentialId: "FR-D11-C1980-24750",
    category: "AI & Anthropic"
  },
  {
    id: "cert-mcp-adv",
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-anthropic-subagents",
    name: "Introduction to Subagents",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-api",
    name: "Building with the Claude API",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-vertex",
    name: "Claude on Google Cloud (Vertex AI)",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-bedrock",
    name: "Claude with Amazon Bedrock",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-code",
    name: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-mcp-intro",
    name: "Introduction to Model Context Protocol (MCP)",
    issuer: "Anthropic",
    date: "Jul 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-kanz-hackathon",
    name: "Kanz AI Training Hackathon",
    issuer: "Kanz AI",
    date: "Jul 2026",
    credentialId: "KANZ-ATT-CA62630103",
    category: "AI & Anthropic"
  },
  {
    id: "cert-ibm-flask",
    name: "Developing AI Applications with Python and Flask",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-ibm-prompting",
    name: "Mastering the Art of Prompting",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "AI & Anthropic"
  },

  // Data & ML
  {
    id: "cert-ibm-py-de",
    name: "Python Project for Data Engineering",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "ZQS3QXR4QY29",
    category: "Data & ML"
  },
  {
    id: "cert-ibm-py-ds",
    name: "Python for Data Science, AI & Development",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "ALGFPK6RUUCM",
    category: "Data & ML"
  },
  {
    id: "cert-aws-ai-practitioner",
    name: "AWS AI Practitioner Challenge",
    issuer: "AWS / Udacity",
    date: "Mar 2026",
    category: "Data & ML"
  },
  {
    id: "cert-aws-ai-scholars",
    name: "AWS AI & ML Scholars 2026 Challenge Completion",
    issuer: "AWS / Udacity",
    date: "Mar 2026",
    category: "Data & ML"
  },
  {
    id: "cert-iti-db",
    name: "MTA: Database Fundamentals",
    issuer: "ITI MaharaTech",
    date: "Sep 2026",
    category: "Data & ML"
  },

  // Full-Stack & Cloud
  {
    id: "cert-ibm-node",
    name: "Developing Back-End Apps with Node.js & Express",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "W5M9NAL6HZXB",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-react",
    name: "Developing Front-End Apps with React",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "II3GMZK6T5RZ",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-cloud",
    name: "Introduction to Cloud Computing",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "F1MWQ15K3B4J",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-git",
    name: "Getting Started with Git & GitHub",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "WD85NG5471HP",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-edureka-copilot",
    name: "Vibe Coding with GitHub Copilot",
    issuer: "Edureka",
    date: "Jun 2026",
    credentialId: "PBM2LCFZK524",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-se-essentials",
    name: "Software Engineering Essentials",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "Full-Stack & Cloud"
  },

  // Business & Programs
  {
    id: "cert-mckinsey-forward",
    name: "McKinsey.org Forward Program",
    issuer: "McKinsey & Company",
    date: "Jun 2026",
    category: "Business & Programs"
  },
  {
    id: "cert-itida-gigs",
    name: "Freelance Qualification Certificate",
    issuer: "ITIDA Gigs",
    date: "Jun 2026",
    category: "Business & Programs"
  },
  {
    id: "cert-icareer-tech",
    name: "Tech for Non-Techies (Digital Tools, Automation & AI)",
    issuer: "iCareer / Plan International",
    date: "Dec 2025",
    category: "Business & Programs"
  }
];

export const projectsCatalogData: Project[] = [
  // ===================== FEATURED FLAGSHIP GRID (8) =====================
  {
    id: "sys-bawsalat-al-adl",
    title: "Bawsalat Al-Adl (بوصلة العدل) — Egyptian Legal Data Warehouse & RAG Platform",
    description:
      "End-to-end medallion ETL and Arabic Official Gazette PDF/OCR ingestion platform featuring a dbt star-schema with SCD2 temporal versioning, Apache Airflow DAG orchestration, PostgreSQL 16 + pgvector RAG search, FastAPI services, and an RTL React 18 interface.",
    category: "Data Warehouse & RAG",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "Dec 2026",
    skills: ["Python", "PostgreSQL 16", "pgvector", "dbt", "Apache Airflow", "FastAPI", "React 18 (RTL)", "Tesseract OCR", "Docker", "RAG", "SCD2"],
    badge: "Flagship · DEPI Graduation",
    role: "Lead Data & Platform Architect",
    github: "https://github.com/Hany-Zamalkawy/bawsalat-al-adl-legal-data-platform",
    relatedProjectId: "arc-mizan",
    relatedNote: "Full-platform evolution of Project Mizan",
    icon: "account_balance"
  },
  {
    id: "sys-home-credit",
    title: "Home Credit Default Risk — CatBoost Credit Scoring Pipeline",
    description:
      "Competitive tabular ML credit-risk pipeline built for The University of Tokyo GCI World 2026 (including home-credit-risk-improved-submission). Aggregates multi-table bureau/installment features with leak-free cross-validation and tuned CatBoost models.",
    category: "Applied ML & Credit Scoring",
    showcaseCategory: "data-ml",
    tier: "featured",
    date: "Nov 2026",
    skills: ["Python", "CatBoost", "Pandas", "NumPy", "Scikit-learn"],
    badge: "GCI World 2026 · UTokyo",
    role: "ML Engineer",
    github: "https://github.com/Hany-Zamalkawy/GCI-world-2026-september-home-credit-risk-competition",
    icon: "analytics"
  },
  {
    id: "sys-telecom-churn",
    title: "Telecom Customer Churn Prediction & Retention Proposal",
    description:
      "GCI World 2026 final assignment pairing an XGBoost churn-scoring pipeline with cohort risk segmentation, cost-benefit uplift modeling, and an executive retention strategy backed by reproducible notebooks and visual diagnostics.",
    category: "Predictive ML & Strategy",
    showcaseCategory: "data-ml",
    tier: "featured",
    date: "Nov–Dec 2026",
    skills: ["Python", "XGBoost", "Jupyter", "Data Visualization", "Pandas"],
    badge: "GCI World 2026 · Final",
    role: "Data Scientist",
    github: "https://github.com/Hany-Zamalkawy/telecom-churn-proposal",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/GCI-World-2026-September-Home-Final-Assignment",
    secondaryGithubLabel: "Final Assignment Repo",
    icon: "query_stats"
  },
  {
    id: "sys-branchline",
    title: "Branchline — Visual AI Workflow Studio & FlyRank AI Portfolio",
    description:
      "Built to make multi-step AI workflows inspectable instead of opaque: combines React Flow, an Express API, and Inngest with graph validation, durable per-node steps, YES/NO routing, strict-schema OpenAI integration, a live execution log, and a verified local deterministic demo mode.",
    category: "Visual AI Orchestration",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "Oct 2026",
    skills: ["React Flow", "TypeScript", "Express.js", "Inngest", "OpenAI API", "Node.js"],
    badge: "Flagship · FlyRank AI",
    role: "Full-Stack AI Engineer",
    github: "https://github.com/Hany-Zamalkawy/moustafa-azab-flyrank-ai.vercel.app/tree/main/ai-yes-no-workflow",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/moustafa-azab-flyrank-ai.vercel.app",
    secondaryGithubLabel: "Internship Portfolio Repo",
    icon: "account_tree"
  },
  {
    id: "sys-task-api",
    title: "Task Management REST API — FastAPI, PostgreSQL & Docker",
    description:
      "Production-structured backend service (FlyRank W3) featuring typed FastAPI CRUD endpoints, PostgreSQL persistence, containerized Docker Compose orchestration, SQLite local parity variant, and interactive OpenAPI/Swagger documentation.",
    category: "Backend REST API",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "Oct 2026",
    skills: ["FastAPI", "PostgreSQL", "Docker", "SQLite", "OpenAPI/Swagger", "Python"],
    badge: "FlyRank W3 · Containerized",
    role: "Backend Engineer",
    github: "https://github.com/Hany-Zamalkawy/flyrank-internship-task-api-postgres-docker",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/task-api-fastapi-flyrank-internship",
    secondaryGithubLabel: "SQLite Variant",
    icon: "api"
  },
  {
    id: "sys-flyrank-auth",
    title: "FlyRank Auth — Node.js, Express & Supabase Authentication API",
    description:
      "Modular authentication and route-protection API built with Node.js, Express, and Supabase Auth, exposing signup, login, session verification, protected middleware guards, and interactive Swagger UI testing.",
    category: "Auth & Security API",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "Oct 2026",
    skills: ["Node.js", "Express", "Supabase Auth", "Swagger UI", "REST APIs"],
    badge: "Auth Microservice",
    role: "Backend Engineer",
    github: "https://github.com/Hany-Zamalkawy/flyrank-auth-login-protect",
    icon: "verified_user"
  },
  {
    id: "sys-atelier-velin",
    title: "ATELIER VÉLIN — Parisian Haute Parfumerie Editorial Landing Page",
    description:
      "DEPI-approved Freelance Yard client deliverable crafting an editorial luxury parfumerie showcase with bespoke typography, fragrance storytelling notes, fluid responsive grids, and zero-bloat vanilla HTML5/CSS3/JS craftsmanship.",
    category: "Editorial Frontend",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "Nov 2026",
    skills: ["JavaScript", "HTML5", "CSS3", "Editorial UI", "Responsive Design"],
    badge: "DEPI Approved Freelance Gig",
    role: "Frontend Architect",
    github: "https://github.com/Hany-Zamalkawy/atelier-velin-Landing-Page-",
    icon: "auto_awesome"
  },
  {
    id: "sys-hanys-world-v2",
    title: "Hanys-World-V2-Portfolio — Cyber-Minimalist Portfolio & Terminal HUD",
    description:
      "Next-generation bilingual EN/AR (RTL/LTR) software & data engineering portfolio featuring a Manifest Terminal with lo-fi Web Audio typing SFX, pipeline visualizer, cross-filtering Skills Matrix, dynamic jsPDF resume compiler, Express REST API, and Cloud Run deployment.",
    category: "Full-Stack Architecture",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "Dec 2026",
    skills: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express.js", "Framer Motion", "Google Cloud Run"],
    badge: "Flagship · Live on Cloud Run",
    role: "Creator & Lead Engineer",
    github: "https://github.com/Hany-Zamalkawy/Hanys-World-V2-Portfolio",
    link: "https://hany-s-world-597716960036.europe-west2.run.app/",
    icon: "deployed_code"
  },

  // ===================== COLLAPSIBLE ENGINEERING ARCHIVE (14) =====================
  // Core & Precursor Systems
  {
    id: "arc-mizan",
    title: "Project Mizan — Egyptian Laws OCR & Automation Pipeline",
    description:
      "Automated Arabic/Latin legal document OCR ingestion and entity classification pipeline using Tesseract OCR, Drive webhooks, n8n workflows, and Streamlit. Directly preceded the full Bawsalat Al-Adl legal data warehouse & RAG platform.",
    category: "OCR & Legal Automation",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["Tesseract OCR", "Python", "n8n Automation", "Streamlit", "Data Pipelines"],
    badge: "Precursor to Bawsalat Al-Adl",
    role: "Automated Pipeline",
    github: "https://github.com/Hany-Zamalkawy/mizan-egyptian-laws-pipeline",
    relatedProjectId: "sys-bawsalat-al-adl",
    icon: "document_scanner"
  },
  {
    id: "arc-farmflow",
    title: "Project FarmFlow — Farm-to-Consumer Supply Chain & Inventory System",
    description:
      "Engineered during the NTI Summer Internship to connect agricultural producers directly with buyers through low-latency inventory syncing, order workflows, and automated route dispatch.",
    category: "Full-Stack & Supply Chain",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "Sep 2026",
    skills: ["Python", "Flask", "PostgreSQL", "Docker", "REST APIs"],
    badge: "NTI Summer Internship",
    role: "Core Maintainer",
    github: "https://github.com/Hany-Zamalkawy/Fram_Flow_NTI_Summer_Intership_Project",
    link: "https://hany-zamalkawy.github.io/Fram_Flow_NTI_Summer_Intership_Project/",
    icon: "hub"
  },
  {
    id: "arc-volt",
    title: "VOLT Analytics Platform — Sports Telemetry & Gear Store",
    description:
      "Athletic telemetry parsing and sports gear showcase capturing velocity vectors, performance zones, and trend diagnostics with responsive visual reporting.",
    category: "Sports Telemetry",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["Python", "JavaScript", "Data Visualization", "Data Pipelines", "Tailwind CSS"],
    badge: "Telemetry Engine",
    role: "Creator",
    github: "https://github.com/Hany-Zamalkawy/-VOLT-Sports",
    link: "https://hany-zamalkawy.github.io/-VOLT-Sports/",
    icon: "monitoring"
  },
  {
    id: "arc-hanys-world-v1",
    title: "HANY'S WORLD (V1) — Bilingual Interactive Portfolio",
    description:
      "First-generation bilingual EN/AR developer portfolio featuring a terminal emulator aesthetic, filterable skill badges, and responsive layout deployed to GitHub Pages.",
    category: "Interactive Frontend",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["React 19", "TypeScript", "Tailwind CSS", "Vite"],
    badge: "V1 Release",
    role: "Creator",
    github: "https://github.com/Hany-Zamalkawy/My-Portfolio-HANY-S-WORLD",
    link: "https://hany-zamalkawy.github.io/My-Portfolio-HANY-S-WORLD/",
    icon: "terminal"
  },
  {
    id: "arc-leon",
    title: "Leon Creative Digital Agency",
    description:
      "Zero-dependency semantic HTML5/CSS3 agency site engineered for maximum render speed, scoring 100/100 across Google Lighthouse performance and accessibility audits.",
    category: "High Performance Web",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    badge: "100/100 Lighthouse",
    role: "Frontend Engineer",
    github: "https://github.com/Hany-Zamalkawy/Leon-Agency",
    link: "https://hany-zamalkawy.github.io/Leon-Agency/",
    icon: "bolt"
  },

  // DEPI Data Engineering & Approved Freelance Gigs
  {
    id: "arc-depi-video-sampling",
    title: "Video Sampling & Quarter-Midpoint Frame Extraction (DEPI Python Mega Project)",
    description:
      "Automated Python/OpenCV media pipeline sampling video streams at deterministic quarter-midpoint timestamps for structured frame extraction and downstream vision datasets.",
    category: "DEPI Python Mega Project",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["Python", "OpenCV", "NumPy", "Data Pipelines"],
    badge: "DEPI Mega Project",
    role: "Data Engineer",
    github: "https://github.com/Hany-Zamalkawy/-DEPI_Python-Mega-project-Video-Sampling-Frame-Extraction",
    icon: "movie_filter"
  },
  {
    id: "arc-depi-auto-mpg",
    title: "Auto MPG EDA & ETL Pipeline (DEPI Mini-Project 6)",
    description:
      "End-to-end exploratory data analysis, missing-value imputation, feature engineering, and visual correlation reporting on the classic Auto MPG automotive dataset.",
    category: "DEPI Data Analysis",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["Python", "Pandas", "NumPy", "Data Visualization", "ETL / ELT"],
    badge: "DEPI Mini-Project 6",
    role: "Data Engineer",
    github: "https://github.com/Hany-Zamalkawy/DEPI-Mini-Project-6-Python-Data-Analysis-and-Visualization",
    icon: "bar_chart"
  },
  {
    id: "arc-depi-retail-sql",
    title: "Retail Sales & Profitability Star-Schema SQL Analysis (DEPI Mini-Project 5)",
    description:
      "Analytical SQL warehousing project modeling Superstore retail facts and dimensions in a Star Schema to uncover margin drivers, regional profitability, and customer cohorts.",
    category: "DEPI SQL Warehousing",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["SQL", "Star / Snowflake Schema", "PostgreSQL", "Power BI"],
    badge: "DEPI Mini-Project 5",
    role: "Data Engineer",
    github: "https://github.com/Hany-Zamalkawy/DEPI-Mini-Project-5-SQL-Superstore-Analysis",
    icon: "table_chart"
  },
  {
    id: "arc-depi-scraping",
    title: "Automated E-Commerce Web Scraping Pipeline — Amazon & Noon",
    description:
      "DEPI-approved Freelance Yard engagement automating structured product, price, and availability extraction across Amazon and Noon with retry resilience and normalized CSV/SQL exports.",
    category: "DEPI Freelance Gig",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "Nov 2026",
    skills: ["Python", "Pandas", "ETL / ELT", "Data Pipelines"],
    badge: "DEPI Approved Freelance Gig",
    role: "Freelance Data Engineer",
    github: "https://github.com/Hany-Zamalkawy",
    icon: "travel_explore"
  },
  {
    id: "arc-depi-cleaning",
    title: "Customer Orders Data Cleaning & Preprocessing Pipeline",
    description:
      "DEPI-approved Freelance Yard engagement delivering automated deduplication, schema standardization, outlier checks, and analytics-ready exports for raw customer order logs.",
    category: "DEPI Freelance Gig",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "Oct 2026",
    skills: ["Python", "Pandas", "NumPy", "ETL / ELT"],
    badge: "DEPI Approved Freelance Gig",
    role: "Freelance Data Engineer",
    github: "https://github.com/Hany-Zamalkawy",
    icon: "cleaning_services"
  },

  // Full-Stack & IBM Projects
  {
    id: "arc-ibm-emotion",
    title: "Emotion Detection Web App — Python, Flask & IBM Watson NLP",
    description:
      "IBM AI application development capstone integrating Watson NLP emotion analysis behind a clean Flask API with unit tests, static code validation, and structured error handling.",
    category: "IBM AI & Flask",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["Python", "Flask", "REST APIs", "IBM Watson NLP"],
    badge: "IBM Capstone",
    role: "Backend AI Developer",
    github: "https://github.com/Hany-Zamalkawy/oaqjp-final-project-emb-ai",
    icon: "psychology"
  },
  {
    id: "arc-artisan-table",
    title: "Artisan Table Restaurant Web App",
    description:
      "Responsive restaurant web platform featuring a dynamic menu showcase, table reservation experience, and customer feedback flow.",
    category: "Full-Stack Web",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["React", "JavaScript", "HTML5", "CSS3"],
    badge: "Web Platform",
    role: "Frontend Developer",
    github: "https://github.com/Hany-Zamalkawy/restaurant_Artisan_Table",
    link: "https://hany-zamalkawy.github.io/restaurant_Artisan_Table/",
    icon: "restaurant"
  },
  {
    id: "arc-ibm-book-review",
    title: "Full-Stack Book Review Platform — Node.js & Express",
    description:
      "IBM Back-End Node.js/Express project implementing JWT/session user authentication, async/await CRUD book review routes, and ISBN/author/title search endpoints.",
    category: "IBM Node.js Backend",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["Node.js", "Express.js", "REST APIs", "JavaScript"],
    badge: "IBM Backend Project",
    role: "Backend Developer",
    github: "https://github.com/Hany-Zamalkawy/ibm-developer-skills-network-expressBookReview.",
    icon: "menu_book"
  },
  {
    id: "arc-ibm-paradise-nursery",
    title: "Paradise Nursery Shopping Cart — React & Redux Toolkit",
    description:
      "IBM Front-End React application featuring categorized botanical catalog browsing, Redux Toolkit cart state slices, dynamic quantity/subtotal updates, and responsive storefront UI.",
    category: "IBM React & Redux",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["React", "Redux Toolkit", "JavaScript", "CSS3"],
    badge: "IBM React Project",
    role: "Frontend Developer",
    github: "https://github.com/Hany-Zamalkawy/paradise-nursery-shopping-cart",
    icon: "shopping_cart"
  }
];

export const featuredSystemsData: Project[] = projectsCatalogData.filter(
  (p) => p.tier === "featured"
);

export const projectsData: Project[] = projectsCatalogData;

export const servicesData: Service[] = [
  {
    id: "srv-fullstack",
    title: "Full-Stack Web Engineering",
    tagline:
      "End-to-end resilient web applications engineered for speed, modularity, and high-load scalability.",
    category: "Full-Stack",
    description:
      "Architecting and implementing modern web applications from responsive React/TypeScript interfaces to containerized backend APIs with clean component design systems and production deployments.",
    deliverables: [
      "Custom Single Page Applications (SPA) & Interactive Dashboards",
      "RESTful Backend API Engineering (Node.js/Express & FastAPI)",
      "Component-Driven UI Engineering with TypeScript, React & Redux Toolkit",
      "Cross-Platform Responsive & Bilingual RTL/LTR Optimization"
    ],
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "FastAPI"],
    icon: "Layers"
  },
  {
    id: "srv-data-eng",
    title: "Data Engineering & Lakehouse Architecture",
    tagline:
      "Medallion ETL/ELT pipelines, dbt/Airflow orchestration, and Star/Snowflake analytical warehouses.",
    category: "Data Engineering",
    description:
      "Designing resilient data pipelines and analytical warehouses grounded in DEPI Batch R5 specialization—turning raw documents, APIs, and operational databases into governed, BI-ready assets.",
    deliverables: [
      "Medallion Batch & Stream ETL/ELT Pipelines (Airflow, dbt, Spark)",
      "Star/Snowflake Schema & SCD2 Temporal Warehouse Modeling",
      "Automated Web Scraping, OCR & Data Cleaning Pipelines",
      "Power BI Dashboards & Analytical Data Marts"
    ],
    techStack: ["Python", "PostgreSQL", "dbt", "Apache Airflow", "Apache Spark", "Power BI"],
    icon: "Database"
  },
  {
    id: "srv-python-backend",
    title: "Python Solutions & Backend Architecture",
    tagline:
      "High-throughput FastAPI/Flask microservices, authentication layers, and performance optimization.",
    category: "Python & Architecture",
    description:
      "Building containerized Python backend services and computational utilities applying SOLID design principles, OpenAPI contracts, and durable background execution.",
    deliverables: [
      "High-Performance FastAPI & Flask Microservices",
      "OpenAPI / Swagger Documentation & Contract Validation",
      "Supabase Auth, JWT Security & Protected Middleware",
      "Asynchronous Workers & Durable Workflow Orchestration"
    ],
    techStack: ["Python", "FastAPI", "Flask", "Docker", "PostgreSQL", "Swagger / OpenAPI"],
    icon: "Terminal"
  },
  {
    id: "srv-ai-agent",
    title: "AI Systems, RAG & Intelligent Automation",
    tagline:
      "Production LLM integrations, pgvector RAG retrieval, MCP tool servers, and predictive ML models.",
    category: "AI & Cloud",
    description:
      "Combining FlyRank AI engineering and UTokyo GCI modeling experience to build inspectable LLM workflows, Anthropic Claude / MCP integrations, RAG search platforms, and tabular ML pipelines.",
    deliverables: [
      "Anthropic Claude API, Vertex AI & Amazon Bedrock Integrations",
      "Model Context Protocol (MCP) Servers & Durable Agent Flows",
      "PostgreSQL + pgvector Semantic Search & Arabic/English RAG",
      "Tabular ML Pipelines (CatBoost, XGBoost, Scikit-learn)"
    ],
    techStack: ["Anthropic Claude API", "MCP", "pgvector", "RAG", "CatBoost", "XGBoost"],
    icon: "Sparkles"
  },
  {
    id: "srv-db-optimization",
    title: "Database Architecture & Optimization",
    tagline:
      "Scalable relational and vector data storage, index tuning, and high-availability schemas.",
    category: "Data Engineering",
    description:
      "Designing structured relational and vector schemas (PostgreSQL 16, pgvector, SQLite, MongoDB), tuning indices, and enforcing transactional integrity for sub-second analytical queries.",
    deliverables: [
      "Relational (SQL) & Vector (pgvector) Schema Modeling",
      "Query Execution Plan Analysis & Index Optimization",
      "SCD2 Versioning & Migration Strategies",
      "Secure Transactional Logic & Connection Pooling"
    ],
    techStack: ["PostgreSQL 16", "pgvector", "SQLite", "SQL", "Star / Snowflake Schema"],
    icon: "Server"
  },
  {
    id: "srv-cloud-devops",
    title: "Cloud Deployment & DevOps Automation",
    tagline:
      "Containerized deployments, automated CI/CD pipelines, and cloud infrastructure reliability.",
    category: "AI & Cloud",
    description:
      "Streamlining the path from local development to reliable production hosting via Docker containerization, GitHub Actions CI/CD, and serverless Cloud Run / Vercel deployments.",
    deliverables: [
      "Docker & Docker Compose Multi-Stage Containerization",
      "Automated CI/CD Pipelines via GitHub Actions",
      "Cloud Run & Vercel Production Deployments",
      "Health Telemetry Endpoints & Environment Security"
    ],
    techStack: ["Docker", "Google Cloud Run", "Git & GitHub", "GitHub Actions", "Vite"],
    icon: "Cloud"
  }
];
