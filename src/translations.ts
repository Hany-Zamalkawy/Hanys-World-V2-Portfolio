import {
  Profile,
  Skill,
  Experience,
  Education,
  Certification,
  Project,
  Service
} from "./types";
import {
  initialProfile,
  skillsData,
  experiencesData,
  educationData,
  certificationsData,
  projectsCatalogData,
  featuredSystemsData,
  servicesData
} from "./data";

export const uiTranslations = {
  en: {
    about: "About",
    specialization: "Specialization",
    architecture: "Architecture",
    experience: "Experience",
    systems: "Systems",
    credentials: "Credentials",
    services: "Services",
    education: "Education",
    projects: "Projects",
    contact: "Contact",
    availableBadge: "Available for Engagements",
    availableSubtext: "AVAILABLE FOR ENGAGEMENTS · ALEXANDRIA, EGYPT / REMOTE",
    exploreArchitecture: "Explore Architecture",
    githubCodebases: "GitHub Codebases",
    specializationKicker: "01 // SPECIALIZATION & STACK",
    specializationTitle: "Dual-Pillar Engineering Specialization",
    specializationSubtitle:
      "Switch between the high-level dual-pillar architecture and the interactive Skills Matrix to cross-filter matching roles and production systems.",
    dualPillarTab: "Dual Pillars",
    skillsMatrixTab: "Interactive Skills Matrix",
    dualPillarTitle: "Dual-Pillar Engineering Specialization",
    dualPillarDesc:
      "Designed with strict separation of concerns: production-grade client & API interfaces paired with distributed data pipelines and AI orchestration.",
    pipelineKicker: "PIPELINE ARCHITECTURE SPEC",
    pipelineTitle: "End-to-End Distributed Data & Service Pipeline",
    pipelineHeadline: "End-to-End Distributed Data & Service Pipeline",
    zeroDataLoss: "Zero Data Loss Schema Guarantee",
    experienceTitle: "Professional Deployments & Initiatives",
    experienceKicker: "03 // TRACK RECORD & ROLES",
    trackRecordTitle: "Professional Deployments & Initiatives",
    trackRecordKicker: "03 // TRACK RECORD & ROLES",
    systemsTitle: "Featured Codebases & Engineering Archive",
    systemsKicker: "04 // PRODUCTION CODEBASES & SYSTEMS",
    viewAllGithub: "View all repositories on GitHub",
    sourceSpecs: "Source Specs",
    liveSystem: "Live System",
    filterAll: "All",
    filterFlagship: "Flagship Systems",
    filterDataMl: "Data & ML",
    filterFullstackApi: "Full-Stack & APIs",
    archiveToggleOpen: "Explore Full Engineering Archive",
    archiveToggleClose: "Collapse Engineering Archive",
    archiveGroupCore: "Core & Previous Systems",
    archiveGroupDepi: "DEPI Data Engineering & Approved Freelance Gigs",
    archiveGroupFullstack: "Full-Stack & IBM Projects",
    credentialsTitle: "Education, Accreditations & Certifications",
    credentialsKicker: "05 // VERIFIED INDUSTRY CREDENTIALS",
    certCatAll: "All",
    certCatAi: "AI & Anthropic",
    certCatData: "Data & ML",
    certCatFullstack: "Full-Stack & Cloud",
    certCatBusiness: "Business & Programs",
    showMoreCerts: "Show All Credentials",
    showLessCerts: "Show Fewer Credentials",
    dispatchTitle: "Dispatch Inquiries & Collaborations",
    dispatchKicker: "> hany@workstation:~$ initiate-contact --secure",
    secureChannelActive: "Secure Channel Active",
    directComm: "// DIRECT COMMUNICATION",
    repoNetwork: "// REPOSITORIES & NETWORK",
    primaryInquiries: "Primary Inquiries",
    copy: "Copy",
    resumeBtn: "Resume / CV",
    sysCyber: "CYBER",
    sysLight: "LIGHT",
    downloadCV: "Download Resume",
    pdfGuideTitle: "DYNAMIC RESUME COMPILER",
    pdfGuideText:
      "Click Download PDF above to compile a fresh, up-to-date PDF directly from the live portfolio data (or use Print / Save for browser layout output).",
    close: "Close",
    clearFilter: "Clear skill filter",
    filteringBy: "Filtering by skill",
    noMatchingRoles: "No experience roles directly list this skill.",
    noMatchingProjects: "No projects match the current category and skill filter.",
    techStackTitle: "Technical Stack",
    techStackDesc:
      "Click any technology below to cross-filter matching roles and systems across the portfolio.",
    servicesKicker: "02 // PRODUCTION SERVICES & CAPABILITIES",
    servicesTitle: "My Services",
    servicesDesc:
      "Scalable full-stack development, high-throughput data engineering pipelines, and intelligent AI backend architecture.",
    servicesSubtitle:
      "Specialized offerings bridging software engineering, data systems, and business architecture.",
    servicesDeliverables: "Key Deliverables & Specifications",
    servicesTech: "Core Technologies & Architectural Stack",
    requestService: "Inquire About Service",
    discussScope: "Discuss Project Scope",
    all: "All",
    languages: "Languages",
    frontEnd: "Front-End",
    backEnd: "Back-End",
    dataEngineering: "Data Engineering",
    cloudAI: "Cloud & AI",
    tools: "Tools",
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
    copied: "Copied!",
    footerDesc: "A developer sandbox of Moustafa Hany Azab. Code. Ship. Impact.",
    backToTop: "Back to top",
    designedBy: "Designed & Engineered by Hany",
    systemReady: "SYSTEM READY",
    emailCopiedToClipboard: "Email copied to clipboard!"
  },
  ar: {
    about: "من أنا",
    specialization: "التخصصات",
    architecture: "المعمارية",
    experience: "الخبرات",
    systems: "الأنظمة",
    credentials: "الاعتمادات",
    services: "الخدمات",
    education: "التعليم",
    projects: "المشاريع",
    contact: "اتصل بي",
    availableBadge: "متاح لفرص عمل ومشاريع",
    availableSubtext: "متاح للتعاقد والعمل · الإسكندرية، مصر / عن بُعد",
    exploreArchitecture: "استكشف المعمارية",
    githubCodebases: "مستودعات GitHub",
    specializationKicker: "01 // التخصص والمهارات",
    specializationTitle: "التخصص الهندسي ومصفوفة المهارات",
    specializationSubtitle:
      "تنقّل بين التخصص الهندسي ثنائي الركائز ومصفوفة المهارات التفاعلية لتصفية الخبرات والمشاريع المرتبطة بكل تقنية فورياً.",
    dualPillarTab: "الركائز الهندسية",
    skillsMatrixTab: "مصفوفة المهارات التفاعلية",
    dualPillarTitle: "التخصص الهندسي ثنائي الركائز",
    dualPillarDesc:
      "مصمم وفق مبدأ الفصل الصارم للمهام: واجهات عميل وواجهات برمجة تطبيقات احترافية مقترنة بخطوط بيانات موزعة وتنسيق الذكاء الاصطناعي.",
    pipelineKicker: "مواصفات خط أنابيب المعمارية",
    pipelineTitle: "خط أنابيب معالجة البيانات والخدمات الموزعة المتكامل",
    pipelineHeadline: "خط أنابيب معالجة البيانات والخدمات الموزعة المتكامل",
    zeroDataLoss: "ضمان سلامة المخططات وصفر فقدان بيانات",
    experienceTitle: "المسيرة المهنية والمبادرات البرمجية",
    experienceKicker: "03 // سجل الخبرات والمبادرات",
    trackRecordTitle: "المسيرة المهنية والمبادرات البرمجية",
    trackRecordKicker: "03 // سجل الخبرات والمبادرات",
    systemsTitle: "الأنظمة الرئيسية والأرشيف الهندسي",
    systemsKicker: "04 // مستودعات وأنظمة الإنتاج",
    viewAllGithub: "عرض كافة المستودعات على GitHub",
    sourceSpecs: "كود المصدر",
    liveSystem: "المعاينة الحية",
    filterAll: "الكل",
    filterFlagship: "الأنظمة الرئيسية",
    filterDataMl: "البيانات وتعلم الآلة",
    filterFullstackApi: "الويب المتكامل و APIs",
    archiveToggleOpen: "استكشف الأرشيف الهندسي الكامل",
    archiveToggleClose: "طي الأرشيف الهندسي",
    archiveGroupCore: "الأنظمة التأسيسية والإصدارات السابقة",
    archiveGroupDepi: "مشاريع DEPI لهندسة البيانات ومشاريع العمل الحر المعتمدة",
    archiveGroupFullstack: "مشاريع التطوير المتكامل و IBM",
    credentialsTitle: "التعليم الأكاديمي والشهادات والاعتمادات",
    credentialsKicker: "05 // الاعتمادات التكنولوجية الدولية",
    certCatAll: "الكل",
    certCatAi: "الذكاء الاصطناعي و Anthropic",
    certCatData: "البيانات وتعلم الآلة",
    certCatFullstack: "الويب المتكامل والسحابة",
    certCatBusiness: "الأعمال والبرامج",
    showMoreCerts: "عرض جميع الشهادات",
    showLessCerts: "عرض شهادات أقل",
    dispatchTitle: "إرسال الاستفسارات والتعاون البرمجي",
    dispatchKicker: "> hany@workstation:~$ initiate-contact --secure",
    secureChannelActive: "قناة اتصال آمنة مفعلة",
    directComm: "// التواصل المباشر",
    repoNetwork: "// المستودعات والشبكات المهنية",
    primaryInquiries: "الاستفسارات الرئيسية",
    copy: "نسخ",
    resumeBtn: "السيرة الذاتية (CV)",
    sysCyber: "سيبراني",
    sysLight: "مضيء",
    downloadCV: "تحميل السيرة الذاتية",
    pdfGuideTitle: "مُجمِّع السيرة الذاتية الديناميكي",
    pdfGuideText:
      "انقر على زر «تحميل PDF» في الأعلى لتوليد ملف PDF مُحدّث تلقائياً من أحدث الخبرات والمشاريع والشهادات (أو استخدم الطباعة للحفظ المباشر).",
    close: "إغلاق",
    clearFilter: "إلغاء تصفية المهارة",
    filteringBy: "تصفية حسب المهارة",
    noMatchingRoles: "لا توجد خبرات تذكر هذه المهارة بشكل مباشر.",
    noMatchingProjects: "لا توجد مشاريع تطابق الفئة والمهارة المحددة حالياً.",
    techStackTitle: "مصفوفة المهارات التقنية",
    techStackDesc:
      "اختر أي تقنية أدناه لتصفية الخبرات المهنية والأنظمة البرمجية المرتبطة بها في جميع أقسام المعرض.",
    servicesKicker: "02 // الخدمات الهندسية والقدرات الإنتاجية",
    servicesTitle: "خدماتي البرمجية والهندسية",
    servicesDesc:
      "تطوير برمجيات الويب المتكاملة، بناء خطوط أنابيب هندسة البيانات، وهندسة خوادم الذكاء الاصطناعي عالية الأداء.",
    servicesSubtitle:
      "خدمات تخصصية تجمع بين هندسة البرمجيات، أنظمة البيانات، ونظم معلومات الأعمال.",
    servicesDeliverables: "أبرز المخرجات والمواصفات الفنية",
    servicesTech: "الركائز والتقنيات المعمارية المعتمدة",
    requestService: "طلب استشارة أو تنفيذ الخدمة",
    discussScope: "مناقشة تفاصيل المشروع",
    all: "الكل",
    languages: "لغات البرمجة",
    frontEnd: "الواجهات الأمامية",
    backEnd: "الأنظمة الخلفية",
    dataEngineering: "هندسة البيانات",
    cloudAI: "السحابة والذكاء الاصطناعي",
    tools: "أدوات التطوير",
    liveDemo: "العرض الحي",
    sourceCode: "كود المشروع",
    copied: "تم النسخ!",
    footerDesc: "مساحة التطوير الخاصة بالمطور مصطفى هاني عزب. برمجة. شحن. تأثير.",
    backToTop: "العودة للأعلى",
    designedBy: "تصميم وتطوير مصطفى هاني",
    systemReady: "النظام جاهز للتشغيل",
    emailCopiedToClipboard: "تم نسخ البريد الإلكتروني للحافظة!"
  }
};

// DRY English exports from data.ts
export const enProfile: Profile = initialProfile;
export const enSkills: Skill[] = skillsData;
export const enExperiences: Experience[] = experiencesData;
export const enEducation: Education[] = educationData;
export const enCertifications: Certification[] = certificationsData;
export const enProjectsCatalog: Project[] = projectsCatalogData;
export const enFeaturedSystems: Project[] = featuredSystemsData;
export const enServices: Service[] = servicesData;

// ===================== ARABIC DATA MODELS (100% PARITY) =====================

export const arProfile: Profile = {
  name: "مصطفى هاني عزب",
  alias: "هاني زملكاوي",
  role: "هندسة البرمجيات والبيانات",
  mission:
    "تصميم وتنفيذ أنظمة برمجية موزعة عالية المرونة، وخطوط أنابيب بيانات ETL/ELT فائقة السرعة، وتدفقات ذكاء اصطناعي متكاملة من البداية حتى الإنتاج.",
  phone: "01228494191",
  email: "moustfahhany5@gmail.com",
  location: "الإسكندرية، مصر",
  portfolioUrl: "https://hany-s-world-597716960036.europe-west2.run.app/",
  githubUrl: "https://github.com/Hany-Zamalkawy",
  linkedinUrl: "https://www.linkedin.com/in/moustafa-hany-azab-4550692b9/?skipRedirect=true",
  focus: [
    "هندسة الويب المتكامل (Sprints / ITIDA)",
    "هندسة البيانات ومستودعات Lakehouse (مبادرة DEPI R5)",
    "تعلم الآلة التطبيقي والنمذجة التنافسية (جامعة طوكيو GCI)",
    "أنظمة الذكاء الاصطناعي و Claude API و MCP (FlyRank AI)"
  ],
  affiliations: [
    "Sprints (ITIDA Train to Hire)",
    "جامعة طوكيو (GCI World / مختبر Matsuo-Iwasawa)",
    "FlyRank AI",
    "مبادرة رواد مصر الرقمية DEPI (الدفعة R5)",
    "المعهد القومي للاتصالات NTI",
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
  bio: "أنا مصطفى هاني عزب (المعروف مهنياً باسم هاني زملكاوي)، طالب نظم معلومات الأعمال (BIS) ومتخصص في هندسة البرمجيات المتكاملة (Full-Stack)، وهندسة البيانات، وأنظمة الذكاء الاصطناعي التطبيقية. عبر برامج وتدريبات عملية مع Sprints (مبادرة ITIDA Train to Hire)، وFlyRank AI، ومبادرة DEPI (الدفعة R5)، وجامعة طوكيو (مختبر Matsuo-Iwasawa — برنامج GCI World)، والمعهد القومي للاتصالات NTI، وIBM؛ أقوم بتصميم واجهات برمجة تطبيقات جاهزة للإنتاج، ومستودعات بيانات بنمط Medallion (dbt وAirflow وPostgreSQL/pgvector وSpark)، وتدفقات عمل مدعومة بنماذج اللغة الكبيرة.",
  heroBio:
    "تصميم وتنفيذ أنظمة برمجية موزعة عالية المرونة، وخطوط أنابيب بيانات فائقة السرعة، وتدفقات أتمتة ذكية بالذكاء الاصطناعي من البداية حتى الإنتاج."
};

export const arSkills: Skill[] = skillsData.map((skill) => {
  const arNameMap: Record<string, string> = {
    "rtl-ui": "واجهات ثنائية اللغة (RTL/LTR)",
    "etl": "خطوط أنابيب البيانات (ETL / ELT)",
    "star-schema": "مخططات Star / Snowflake",
    "mcp": "بروتوكول سياق النماذج (MCP)",
    "rest-apis": "واجهات REST APIs"
  };
  return {
    ...skill,
    name: arNameMap[skill.canonicalKey] || skill.name
  };
});

export const arExperiences: Experience[] = [
  {
    id: "exp-sprints-fullstack",
    period: "ديسمبر 2026 — الحالي",
    role: "متدرب تطوير الويب المتكامل — Sprints (برنامج ITIDA Train to Hire)",
    company: "Sprints · مبادرة ITIDA Train to Hire · مصر (عن بُعد)",
    isActive: true,
    bullets: [
      "اختياري ضمن البرنامج المكثف ITIDA Train to Hire المدعوم من Sprints للتأهيل الاحترافي في هندسة البرمجيات المتكاملة (Full-Stack).",
      "بناء وتصميم تطبيقات ويب شاملة قابلة للتوسع عبر دمج واجهات برمجة التطبيقات الخلفية وقواعد البيانات العلائقية مع واجهات React/TypeScript حديثة.",
      "تطبيق المعمارية النظيفة وإدارة الإصدارات ومنهجيات العمل الرشيقة (Agile) ومعايير النشر الاحترافي عبر تسليمات البرنامج."
    ],
    skillsUsed: ["React 19", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Git"]
  },
  {
    id: "exp-flyrank-frontend",
    period: "أكتوبر 2026 — الحالي (3 أشهر)",
    role: "هندسة واجهات الذكاء الاصطناعي (Front-end AI Engineering)",
    company: "FlyRank AI · شيكاغو، إلينوي، الولايات المتحدة (عن بُعد)",
    isActive: true,
    bullets: [
      "تصميم وهندسة واجهات مستخدم عالية الأداء مخصصة لمسارات عمل نماذج اللغة الكبيرة (LLMs) ومنصات التفرع المرئي (React Flow) وتطبيقات الذكاء الاصطناعي.",
      "دمج واجهات برمجة التطبيقات غير المتزامنة ومسارات التدفق الحي (Streaming Endpoints) لعرض مخرجات النماذج وسجلات التنفيذ لحظياً.",
      "تحسين إدارة حالة الواجهة الأمامية وتقليل زمن الاستجابة لتجربة تفاعلية سلسة عبر أدوات الذكاء الاصطناعي."
    ],
    skillsUsed: ["React.js", "TypeScript", "React Flow", "Tailwind CSS", "Streaming APIs", "LLM Workflows"]
  },
  {
    id: "exp-depi",
    period: "يوليو 2026 — ديسمبر 2026 (6 أشهر — مكتمل)",
    role: "مهندس بيانات (Data Engineer)",
    company: "مبادرة رواد مصر الرقمية (DEPI) - الدفعة R5 · الإسكندرية، مصر",
    bullets: [
      "إتمام التخصص المكثف في هندسة البيانات (الدفعة R5) بنجاح، وتنفيذ مشروع التخرج المتكامل «بوصلة العدل» (مستودع بيانات قانوني ومنصة RAG).",
      "تطوير مسارات البيانات الضخمة والتحليلات باستخدام Apache Spark وHadoop وdbt وApache Airflow، ونمذجة مخططات Star/Snowflake مع تتبع SCD2، ولوحات Power BI، ومسارات البيانات السحابية.",
      "تسليم 3 مشاريع عمل حر معتمدة عبر منصة Freelance Yard (صفحة ATELIER VÉLIN، وخط استخراج بيانات Amazon وNoon، وخط تنظيف ومعالجة طلبات العملاء)."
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
    period: "يونيو 2026 — أكتوبر 2026 (5 أشهر)",
    role: "هندسة الذكاء الاصطناعي الخلفية (Backend AI Engineering)",
    company: "FlyRank AI · شيكاغو، إلينوي، الولايات المتحدة (عن بُعد)",
    bullets: [
      "إتمام 42 تكليفاً هندسياً عملياً إضافة إلى مشروع التخرج النهائي (Capstone) في معماريات الخوادم الخلفية للذكاء الاصطناعي وأطر Anthropic Claude وتكاملات بروتوكول MCP.",
      "بناء واجهات REST APIs وخدمات مصادقة معبأة بالحاويات (FastAPI + PostgreSQL + Docker وNode.js/Express + Supabase Auth) لدعم أنظمة تحسين محركات التوليد (GEO).",
      "التعاون مع فرق هندسية عن بُعد لبناء مسارات تنفيذ موثوقة باستخدام Inngest وتكاملات نماذج اللغة بمخططات صارمة."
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
    period: "أغسطس 2026 — سبتمبر 2026 (شهران)",
    role: "مطور بايثون (Python Developer)",
    company: "المعهد القومي للاتصالات (NTI) · برنامج التدريب الصيفي NTI & ITIDA",
    bullets: [
      "بناء حلول خلفية بلغة بايثون (من ضمنها منصة FarmFlow) وتحسين أداء التطبيقات خلال البرنامج التدريبي الصيفي لـ NTI وITIDA.",
      "تطبيق مبادئ هندسة البرمجيات الحديثة على مشاريع عملية تدعم مسارات التطوير الشامل وهندسة البيانات."
    ],
    skillsUsed: ["Python", "Flask", "Software Architecture", "REST APIs", "Git"]
  },
  {
    id: "exp-kanz-hackathon",
    period: "يوليو 2026",
    role: "مشارك – هاكاثون Kanz AI التدريبي للذكاء الاصطناعي",
    company: "Kanz AI",
    bullets: [
      "تصميم وهندسة نماذج أولية بالذكاء الاصطناعي التوليدي وأطر تعلم الآلة، وبناء منطق الخادم الخلفي ومعمارية قابلة للتوسع."
    ],
    skillsUsed: ["Generative AI", "Python", "Backend Logic", "Architecture"]
  },
  {
    id: "exp-pathline",
    period: "فبراير 2026 — يوليو 2026 (6 أشهر)",
    role: "متدرب تطوير الويب (Web Development Intern)",
    company: "أكاديمية باث لاين للتدريب (PathLine) · القاهرة، مصر",
    bullets: [
      "تطوير مشاريع واجهات أمامية واقعية باستخدام HTML5 الدلالية وCSS3 المعيارية وJavaScript مع تحقيق أداء عالٍ في اختبارات Lighthouse."
    ],
    skillsUsed: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
  },
  {
    id: "exp-itida",
    period: "مارس 2026 — يونيو 2026 (4 أشهر)",
    role: "تأهيل العمل الحر (itida+gigs Freelance)",
    company: "ITIDA Gigs · الجيزة، مصر",
    bullets: [
      "إتمام برنامج ITIDA Gigs لتأهيل العمل الحر، والربط بين الأسس الأكاديمية في نظم معلومات الأعمال وتسليم مشاريع ويب وبيانات للعملاء."
    ],
    skillsUsed: ["React.js", "JavaScript", "Client Deliverables", "Web Development"]
  },
  {
    id: "exp-icareer",
    period: "نوفمبر 2025 — ديسمبر 2025 (شهران)",
    role: "تدريب التقنية لغير التقنيين (الأدوات الرقمية، الأتمتة والذكاء الاصطناعي)",
    company: "iCareer · الإسكندرية، مصر",
    bullets: [
      "إتقان أتمتة سير العمل والأدوات الرقمية ودمج الذكاء الاصطناعي لتبسيط العمليات وتعميق التفكير المعماري للأنظمة."
    ],
    skillsUsed: ["n8n Automation", "AI Tools", "Digital Workflows"]
  }
];

export const arEducation: Education[] = [
  {
    id: "edu-tokyo",
    degree: "برنامج القادة المبدعين العالميين (GCI World) — علوم البيانات والذكاء الاصطناعي",
    school: "جامعة طوكيو (مختبر Matsuo-Iwasawa)",
    period: "سبتمبر 2026 — الحالي",
    highlights: [
      "مجموعة أدوات بايثون للبيانات (NumPy وPandas وMatplotlib)، واستعلامات SQL، وأساسيات تعلم الآلة.",
      "النمذجة التنافسية في مخاطر الائتمان (Home Credit بـ CatBoost) وتنبؤ تسرب عملاء الاتصالات (XGBoost)."
    ]
  },
  {
    id: "edu-bis",
    degree: "بكالوريوس نظم معلومات الأعمال (BIS)",
    school: "معاهد أبو قير العليا · الإسكندرية، مصر",
    period: "سبتمبر 2025 — مايو 2029",
    highlights: [
      "مشاركة فعالة في الأنشطة الطلابية التقنية والقيادة في مجتمعات الذكاء الاصطناعي وتحليل النظم.",
      "تركيز أكاديمي وتطبيقي على تصميم قواعد البيانات العلائقية وهندسة برمجيات الأعمال وذكاء الأعمال."
    ]
  },
  {
    id: "edu-vc",
    degree: "الدبلوم الوطني العالي (Higher National Diploma)",
    school: "كلية فيكتوريا، الإسكندرية · الإسكندرية، مصر",
    period: "سبتمبر 2010 — أغسطس 2025",
    highlights: [
      "إتمام المرحلة الثانوية بتأسيس قوي في الرياضيات والتفكير التحليلي وإجادة اللغة الإنجليزية."
    ]
  }
];

export const arCertifications: Certification[] = [
  // AI & Anthropic
  {
    id: "cert-flyrank-be-ai",
    name: "هندسة الذكاء الاصطناعي الخلفية (Backend AI Engineering)",
    issuer: "FlyRank AI",
    date: "أكتوبر 2026",
    credentialId: "FR-D11-05560-173CE",
    category: "AI & Anthropic"
  },
  {
    id: "cert-flyrank-ai-fluency",
    name: "طلاقة الذكاء الاصطناعي (AI Fluency)",
    issuer: "FlyRank AI",
    date: "أكتوبر 2026",
    credentialId: "FR-D11-C1980-24750",
    category: "AI & Anthropic"
  },
  {
    id: "cert-mcp-adv",
    name: "بروتوكول سياق النماذج (MCP): مواضيع متقدمة",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-anthropic-subagents",
    name: "مقدمة إلى الوكلاء الفرعيين (Introduction to Subagents)",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-api",
    name: "بناء التطبيقات باستخدام Claude API",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-vertex",
    name: "تشغيل Claude على Google Cloud (Vertex AI)",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-bedrock",
    name: "دمج Claude مع Amazon Bedrock",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-claude-code",
    name: "التطوير العملي باستخدام Claude Code",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-mcp-intro",
    name: "مقدمة إلى بروتوكول سياق النماذج (MCP)",
    issuer: "Anthropic",
    date: "يوليو 2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-kanz-hackathon",
    name: "هاكاثون Kanz AI التدريبي للذكاء الاصطناعي",
    issuer: "Kanz AI",
    date: "يوليو 2026",
    credentialId: "KANZ-ATT-CA62630103",
    category: "AI & Anthropic"
  },
  {
    id: "cert-ibm-flask",
    name: "تطوير تطبيقات الذكاء الاصطناعي باستخدام Python و Flask",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "AI & Anthropic"
  },
  {
    id: "cert-ibm-prompting",
    name: "إتقان فن هندسة الأوامر (Mastering the Art of Prompting)",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "AI & Anthropic"
  },

  // Data & ML
  {
    id: "cert-ibm-py-de",
    name: "مشروع بايثون لهندسة البيانات (Python Project for Data Engineering)",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "ZQS3QXR4QY29",
    category: "Data & ML"
  },
  {
    id: "cert-ibm-py-ds",
    name: "بايثون لعلوم البيانات والذكاء الاصطناعي والتطوير",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "ALGFPK6RUUCM",
    category: "Data & ML"
  },
  {
    id: "cert-aws-ai-practitioner",
    name: "تحدي ممارس الذكاء الاصطناعي من AWS",
    issuer: "AWS / Udacity",
    date: "مارس 2026",
    category: "Data & ML"
  },
  {
    id: "cert-aws-ai-scholars",
    name: "إتمام تحدي منحة AWS للذكاء الاصطناعي وتعلم الآلة 2026",
    issuer: "AWS / Udacity",
    date: "مارس 2026",
    category: "Data & ML"
  },
  {
    id: "cert-iti-db",
    name: "أساسيات قواعد البيانات (MTA: Database Fundamentals)",
    issuer: "معهد تكنولوجيا المعلومات ITI MaharaTech",
    date: "سبتمبر 2026",
    category: "Data & ML"
  },

  // Full-Stack & Cloud
  {
    id: "cert-ibm-node",
    name: "تطوير تطبيقات الباك إند باستخدام Node.js و Express",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "W5M9NAL6HZXB",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-react",
    name: "تطوير تطبيقات الفرونت إند باستخدام React",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "II3GMZK6T5RZ",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-cloud",
    name: "مقدمة في الحوسبة السحابية (Cloud Computing)",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "F1MWQ15K3B4J",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-ibm-git",
    name: "البدء باستخدام Git و GitHub",
    issuer: "IBM / Coursera",
    date: "2026",
    credentialId: "WD85NG5471HP",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-edureka-copilot",
    name: "التطوير المعزز باستخدام GitHub Copilot",
    issuer: "Edureka",
    date: "يونيو 2026",
    credentialId: "PBM2LCFZK524",
    category: "Full-Stack & Cloud"
  },
  {
    id: "cert-se-essentials",
    name: "أساسيات هندسة البرمجيات",
    issuer: "IBM / Coursera",
    date: "2026",
    category: "Full-Stack & Cloud"
  },

  // Business & Programs
  {
    id: "cert-mckinsey-forward",
    name: "برنامج McKinsey.org Forward للقيادة وحل المشكلات",
    issuer: "McKinsey & Company",
    date: "يونيو 2026",
    category: "Business & Programs"
  },
  {
    id: "cert-itida-gigs",
    name: "شهادة تأهيل العمل الحر (ITIDA Gigs)",
    issuer: "ITIDA Gigs",
    date: "يونيو 2026",
    category: "Business & Programs"
  },
  {
    id: "cert-icareer-tech",
    name: "التقنية لغير التقنيين (الأدوات الرقمية، الأتمتة والذكاء الاصطناعي)",
    issuer: "iCareer / Plan International",
    date: "ديسمبر 2025",
    category: "Business & Programs"
  }
];

export const arProjectsCatalog: Project[] = [
  // ===================== FEATURED FLAGSHIP GRID (8) =====================
  {
    id: "sys-bawsalat-al-adl",
    title: "بوصلة العدل (Bawsalat Al-Adl) — مستودع البيانات القانونية المصرية ومنصة RAG",
    description:
      "منصة هندسة بيانات متكاملة بنمط Medallion لاستيعاب الجريدة الرسمية المصرية عبر OCR، تضم مستودع dbt بمخطط نجمي وتتبع زمني SCD2، وجدولة Apache Airflow، وبحث دلالي RAG عبر PostgreSQL 16 وpgvector، وخدمات FastAPI، وواجهة React 18 عربية (RTL).",
    category: "مستودع بيانات ومنصة RAG",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "ديسمبر 2026",
    skills: ["Python", "PostgreSQL 16", "pgvector", "dbt", "Apache Airflow", "FastAPI", "React 18 (RTL)", "Tesseract OCR", "Docker", "RAG", "SCD2"],
    badge: "النظام الرئيسي · تخرج DEPI",
    role: "مهندس البيانات والمعمارية الرئيسي",
    github: "https://github.com/Hany-Zamalkawy/bawsalat-al-adl-legal-data-platform",
    relatedProjectId: "arc-mizan",
    relatedNote: "التطور الكامل لمنصة مشروع ميزان (Project Mizan)",
    icon: "account_balance"
  },
  {
    id: "sys-home-credit",
    title: "تقييم مخاطر التعثر الائتماني — خط تعلم آلة بـ CatBoost (GCI World 2026)",
    description:
      "خط تعلم آلة تنافسي لتسجيل مخاطر الائتمان ضمن برنامج جامعة طوكيو GCI World 2026 (بما يشمل تحسينات home-credit-risk-improved-submission)، يدمج هندسة الميزات عبر الجداول المتعددة والتحقق المتقاطع وضبط نماذج CatBoost.",
    category: "تعلم آلة وتقييم ائتماني",
    showcaseCategory: "data-ml",
    tier: "featured",
    date: "نوفمبر 2026",
    skills: ["Python", "CatBoost", "Pandas", "NumPy", "Scikit-learn"],
    badge: "GCI World 2026 · جامعة طوكيو",
    role: "مهندس تعلم آلة",
    github: "https://github.com/Hany-Zamalkawy/GCI-world-2026-september-home-credit-risk-competition",
    icon: "analytics"
  },
  {
    id: "sys-telecom-churn",
    title: "التنبؤ بتسرب عملاء الاتصالات ومقترح الاستبقاء (GCI World 2026)",
    description:
      "المشروع الختامي لبرنامج GCI World 2026 يجمع بين نموذج XGBoost للتنبؤ بتسرب العملاء وتقسيم الشرائح حسب المخاطر، مع مقترح تنفيذي لاستراتيجيات الاستبقاء مدعوم بتحليلات بصرية قابلة للتكرار.",
    category: "تحليلات تنبؤية واستراتيجية أعمال",
    showcaseCategory: "data-ml",
    tier: "featured",
    date: "نوفمبر – ديسمبر 2026",
    skills: ["Python", "XGBoost", "Jupyter", "Data Visualization", "Pandas"],
    badge: "GCI World 2026 · المشروع النهائي",
    role: "عالم بيانات",
    github: "https://github.com/Hany-Zamalkawy/telecom-churn-proposal",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/GCI-World-2026-September-Home-Final-Assignment",
    secondaryGithubLabel: "مستودع التكليف النهائي",
    icon: "query_stats"
  },
  {
    id: "sys-branchline",
    title: "Branchline — استوديو تدفقات الذكاء الاصطناعي المرئية ومحفظة FlyRank AI",
    description:
      "أداة تجعل مسارات الذكاء الاصطناعي متعددة الخطوات شفافة وقابلة للتتبع: تجمع بين React Flow وخادم Express وInngest مع التحقق من الرسوم البيانية، وتنفيذ الخطوات الموثوقة لكل عقدة، وتوجيه YES/NO، وتكامل OpenAI بمخطط صارم، وسجل تنفيذ مرئي يعمل في وضع عرض محلي حتمي.",
    category: "تنسيق تدفقات الذكاء الاصطناعي",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "أكتوبر 2026",
    skills: ["React Flow", "TypeScript", "Express.js", "Inngest", "OpenAI API", "Node.js"],
    badge: "نظام رئيسي · FlyRank AI",
    role: "مهندس ذكاء اصطناعي متكامل",
    github: "https://github.com/Hany-Zamalkawy/moustafa-azab-flyrank-ai.vercel.app/tree/main/ai-yes-no-workflow",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/moustafa-azab-flyrank-ai.vercel.app",
    secondaryGithubLabel: "مستودع محفظة التدريب",
    icon: "account_tree"
  },
  {
    id: "sys-task-api",
    title: "واجهة برمجة إدارة المهام — FastAPI و PostgreSQL و Docker (FlyRank W3)",
    description:
      "خدمة خلفية متكاملة (الأسبوع الثالث في FlyRank) تضم نقاط CRUD مُعرّفة بالأنواع في FastAPI، وتخزين PostgreSQL، وحاويات Docker Compose، ونسخة SQLite محلية، وتوثيق OpenAPI/Swagger تفاعلي.",
    category: "واجهة برمجة تطبيقات خلفية",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "أكتوبر 2026",
    skills: ["FastAPI", "PostgreSQL", "Docker", "SQLite", "OpenAPI/Swagger", "Python"],
    badge: "FlyRank W3 · حاويات Docker",
    role: "مهندس أنظمة خلفية",
    github: "https://github.com/Hany-Zamalkawy/flyrank-internship-task-api-postgres-docker",
    secondaryGithub: "https://github.com/Hany-Zamalkawy/task-api-fastapi-flyrank-internship",
    secondaryGithubLabel: "نسخة SQLite",
    icon: "api"
  },
  {
    id: "sys-flyrank-auth",
    title: "FlyRank Auth — واجهة مصادقة وحماية مسارات بـ Node.js و Express و Supabase",
    description:
      "خدمة مصادقة معيارية مبنية باستخدام Node.js وExpress وSupabase Auth توفر تسجيل المستخدمين، وتوثيق الجلسات، وطبقات Middleware لحماية المسارات، مع واجهة Swagger UI للاختبار المباشر.",
    category: "المصادقة وأمن الواجهات",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "أكتوبر 2026",
    skills: ["Node.js", "Express", "Supabase Auth", "Swagger UI", "REST APIs"],
    badge: "خدمة مصادقة مصغرة",
    role: "مهندس أنظمة خلفية",
    github: "https://github.com/Hany-Zamalkawy/flyrank-auth-login-protect",
    icon: "verified_user"
  },
  {
    id: "sys-atelier-velin",
    title: "ATELIER VÉLIN — صفحة هبوط تحريرية لدار عطور باريسية فاخرة",
    description:
      "مشروع عمل حر معتمد من مبادرة DEPI لتصميم واجهة تحريرية فاخرة لدار عطور باريسية بتايبوجرافي راقٍ وسرد عطري وتصميم متجاوب فائق الخفة باستخدام JavaScript وHTML5 وCSS3.",
    category: "واجهات تحريرية",
    showcaseCategory: "fullstack-api",
    tier: "featured",
    date: "نوفمبر 2026",
    skills: ["JavaScript", "HTML5", "CSS3", "Editorial UI", "Responsive Design"],
    badge: "مشروع عمل حر معتمد · DEPI",
    role: "مهندس واجهات أمامية",
    github: "https://github.com/Hany-Zamalkawy/atelier-velin-Landing-Page-",
    icon: "auto_awesome"
  },
  {
    id: "sys-hanys-world-v2",
    title: "Hanys-World-V2-Portfolio — محفظة هندسة البرمجيات والواجهة الطرفية",
    description:
      "الإصدار الثاني من منصة الأعمال ثنائية اللغة (عربي/إنجليزي) بواجهة طرفية ومؤثرات صوتية خافتة، ومخطط معمارية خطوط البيانات، ومصفوفة مهارات تفاعلية، ومُجمِّع سيرة ذاتية ديناميكي بـ jsPDF، وخادم Express منشور على Cloud Run.",
    category: "تطوير متكامل ومعمارية الأنظمة",
    showcaseCategory: "flagship",
    tier: "featured",
    date: "ديسمبر 2026",
    skills: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express.js", "Framer Motion", "Google Cloud Run"],
    badge: "نظام رئيسي · منشور على Cloud Run",
    role: "المؤسس والمهندس الرئيسي",
    github: "https://github.com/Hany-Zamalkawy/Hanys-World-V2-Portfolio",
    link: "https://hany-s-world-597716960036.europe-west2.run.app/",
    icon: "deployed_code"
  },

  // ===================== COLLAPSIBLE ENGINEERING ARCHIVE (14) =====================
  {
    id: "arc-mizan",
    title: "مشروع ميزان (Project Mizan) — خط OCR وأتمتة القوانين المصرية",
    description:
      "خط أتمتة لاستيعاب العقود والنصوص القانونية العربية واللاتينية عبر Tesseract OCR وn8n وStreamlit؛ وهو النواة الأولية التي تطورت لاحقاً إلى منصة «بوصلة العدل» الكاملة.",
    category: "أتمتة المستندات و OCR",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["Tesseract OCR", "Python", "n8n Automation", "Streamlit", "Data Pipelines"],
    badge: "النواة السابقة لبوصلة العدل",
    role: "خط أنابيب مؤتمت",
    github: "https://github.com/Hany-Zamalkawy/mizan-egyptian-laws-pipeline",
    relatedProjectId: "sys-bawsalat-al-adl",
    icon: "document_scanner"
  },
  {
    id: "arc-farmflow",
    title: "منصة FarmFlow — سلاسل الإمداد والمخزون الزراعي (NTI)",
    description:
      "نظام طُوّر خلال التدريب الصيفي في NTI لربط المنتجين الزراعيين مباشرة بالمشترين مع مزامنة المخزون وإدارة الطلبات وأتمتة التوزيع.",
    category: "الويب المتكامل وسلاسل الإمداد",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "سبتمبر 2026",
    skills: ["Python", "Flask", "PostgreSQL", "Docker", "REST APIs"],
    badge: "التدريب الصيفي NTI",
    role: "المطور الرئيسي",
    github: "https://github.com/Hany-Zamalkawy/Fram_Flow_NTI_Summer_Intership_Project",
    link: "https://hany-zamalkawy.github.io/Fram_Flow_NTI_Summer_Intership_Project/",
    icon: "hub"
  },
  {
    id: "arc-volt",
    title: "منصة VOLT للتحليلات الرياضية ومتجر المعدات",
    description:
      "نظام لتحليل القياسات الرياضية وعرض الإحصاءات ومؤشرات الأداء بواجهات بصرية متجاوبة.",
    category: "تحليلات رياضية",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["Python", "JavaScript", "Data Visualization", "Data Pipelines", "Tailwind CSS"],
    badge: "محرك القياسات",
    role: "المؤسس",
    github: "https://github.com/Hany-Zamalkawy/-VOLT-Sports",
    link: "https://hany-zamalkawy.github.io/-VOLT-Sports/",
    icon: "monitoring"
  },
  {
    id: "arc-hanys-world-v1",
    title: "HANY'S WORLD (الإصدار الأول) — محفظة أعمال ثنائية اللغة",
    description:
      "النسخة الأولى من محفظة الأعمال السيبرانية ثنائية اللغة مع دعم تصفية المهارات ومحاكاة الواجهة الطرفية على GitHub Pages.",
    category: "واجهات تفاعلية",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["React 19", "TypeScript", "Tailwind CSS", "Vite"],
    badge: "الإصدار V1",
    role: "المؤسس",
    github: "https://github.com/Hany-Zamalkawy/My-Portfolio-HANY-S-WORLD",
    link: "https://hany-zamalkawy.github.io/My-Portfolio-HANY-S-WORLD/",
    icon: "terminal"
  },
  {
    id: "arc-leon",
    title: "وكالة ليون الرقمية الإبداعية (Leon Agency)",
    description:
      "واجهة وكالة رقمية فائقة السرعة بدون مكتبات خارجية حققت 100/100 في اختبارات الأداء وإمكانية الوصول على Google Lighthouse.",
    category: "ويب فائق الأداء",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "core",
    date: "2026",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    badge: "100/100 Lighthouse",
    role: "مهندس واجهات",
    github: "https://github.com/Hany-Zamalkawy/Leon-Agency",
    link: "https://hany-zamalkawy.github.io/Leon-Agency/",
    icon: "bolt"
  },
  {
    id: "arc-depi-video-sampling",
    title: "استخلاص الإطارات الزمنية للفيديو (مشروع DEPI Python Mega Project)",
    description:
      "خط معالجة فيديو مؤتمت بـ Python وOpenCV لأخذ عينات الفيديو عند نقاط الربع والمنتصف الزمنية وتجهيز مجموعات بيانات الرؤية الحاسوبية.",
    category: "مشروع DEPI ضخم بـ Python",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["Python", "OpenCV", "NumPy", "Data Pipelines"],
    badge: "DEPI Mega Project",
    role: "مهندس بيانات",
    github: "https://github.com/Hany-Zamalkawy/-DEPI_Python-Mega-project-Video-Sampling-Frame-Extraction",
    icon: "movie_filter"
  },
  {
    id: "arc-depi-auto-mpg",
    title: "تحليل واستكشاف بيانات Auto MPG وخط ETL (مشروع DEPI المصغر 6)",
    description:
      "تحليل استكشافي شامل ومعالجة القيم المفقودة وهندسة الميزات والتصور البياني لبيانات كفاءة استهلاك الوقود Auto MPG.",
    category: "تحليل بيانات DEPI",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["Python", "Pandas", "NumPy", "Data Visualization", "ETL / ELT"],
    badge: "DEPI Mini-Project 6",
    role: "مهندس بيانات",
    github: "https://github.com/Hany-Zamalkawy/DEPI-Mini-Project-6-Python-Data-Analysis-and-Visualization",
    icon: "bar_chart"
  },
  {
    id: "arc-depi-retail-sql",
    title: "تحليل مبيعات وربحية التجزئة بمخطط نجمي SQL (مشروع DEPI المصغر 5)",
    description:
      "نمذجة جداول الحقائق والأبعاد بمخطط Star Schema على بيانات Superstore لاستخراج مؤشرات الربحية والقطاعات الإقليمية عبر استعلامات SQL تحليلية.",
    category: "مستودعات بيانات SQL · DEPI",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "2026",
    skills: ["SQL", "Star / Snowflake Schema", "PostgreSQL", "Power BI"],
    badge: "DEPI Mini-Project 5",
    role: "مهندس بيانات",
    github: "https://github.com/Hany-Zamalkawy/DEPI-Mini-Project-5-SQL-Superstore-Analysis",
    icon: "table_chart"
  },
  {
    id: "arc-depi-scraping",
    title: "خط استخراج بيانات التجارة الإلكترونية المؤتمت — Amazon و Noon",
    description:
      "مشروع عمل حر معتمد من DEPI لأتمتة استخراج بيانات المنتجات والأسعار والتوافر من Amazon وNoon مع إعادة المحاولة التلقائية وتصدير بيانات مُنظمة.",
    category: "عمل حر معتمد · DEPI",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "نوفمبر 2026",
    skills: ["Python", "Pandas", "ETL / ELT", "Data Pipelines"],
    badge: "مشروع عمل حر معتمد · DEPI",
    role: "مهندس بيانات مستقل",
    github: "https://github.com/Hany-Zamalkawy",
    icon: "travel_explore"
  },
  {
    id: "arc-depi-cleaning",
    title: "خط تنظيف وتجهيز بيانات طلبات العملاء",
    description:
      "مشروع عمل حر معتمد من DEPI لتنقية سجلات طلبات العملاء وإزالة التكرار وتوحيد المخططات وفحص القيم الشاذة لإنتاج ملفات جاهزة للتحليل.",
    category: "عمل حر معتمد · DEPI",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "depi",
    date: "أكتوبر 2026",
    skills: ["Python", "Pandas", "NumPy", "ETL / ELT"],
    badge: "مشروع عمل حر معتمد · DEPI",
    role: "مهندس بيانات مستقل",
    github: "https://github.com/Hany-Zamalkawy",
    icon: "cleaning_services"
  },
  {
    id: "arc-ibm-emotion",
    title: "تطبيق تحليل المشاعر — Python و Flask و IBM Watson NLP",
    description:
      "المشروع النهائي لتطوير تطبيقات الذكاء الاصطناعي من IBM بدمج محرك Watson NLP داخل واجهة Flask مع اختبارات الوحدات والتحقق من جودة الشيفرة.",
    category: "الذكاء الاصطناعي و Flask · IBM",
    showcaseCategory: "data-ml",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["Python", "Flask", "REST APIs", "IBM Watson NLP"],
    badge: "مشروع IBM النهائي",
    role: "مطور ذكاء اصطناعي",
    github: "https://github.com/Hany-Zamalkawy/oaqjp-final-project-emb-ai",
    icon: "psychology"
  },
  {
    id: "arc-artisan-table",
    title: "منصة مطعم Artisan Table الإلكترونية",
    description:
      "تطبيق ويب متجاوب للمطاعم يضم قائمة طعام تفاعلية ونظام حجز طاولات وتجربة آراء العملاء.",
    category: "تطوير الويب",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["React", "JavaScript", "HTML5", "CSS3"],
    badge: "منصة ويب",
    role: "مطور واجهات أمامية",
    github: "https://github.com/Hany-Zamalkawy/restaurant_Artisan_Table",
    link: "https://hany-zamalkawy.github.io/restaurant_Artisan_Table/",
    icon: "restaurant"
  },
  {
    id: "arc-ibm-book-review",
    title: "منصة مراجعات الكتب المتكاملة — Node.js و Express",
    description:
      "مشروع IBM لتطوير الخوادم الخلفية يشمل مصادقة المستخدمين عبر JWT والجلسات ومسارات CRUD غير المتزامنة والبحث برقم ISBN والمؤلف والعنوان.",
    category: "تطوير خوادم Node.js · IBM",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["Node.js", "Express.js", "REST APIs", "JavaScript"],
    badge: "مشروع IBM للباك إند",
    role: "مطور أنظمة خلفية",
    github: "https://github.com/Hany-Zamalkawy/ibm-developer-skills-network-expressBookReview.",
    icon: "menu_book"
  },
  {
    id: "arc-ibm-paradise-nursery",
    title: "متجر وسلة مشتريات Paradise Nursery — React و Redux Toolkit",
    description:
      "تطبيق IBM للواجهات الأمامية يعرض كتالوج نباتات مصنف مع إدارة حالة السلة عبر Redux Toolkit وتحديث فوري للكميات والإجمالي.",
    category: "واجهات React و Redux · IBM",
    showcaseCategory: "fullstack-api",
    tier: "archive",
    archiveGroup: "fullstack-ibm",
    date: "2026",
    skills: ["React", "Redux Toolkit", "JavaScript", "CSS3"],
    badge: "مشروع IBM للفرونت إند",
    role: "مطور واجهات أمامية",
    github: "https://github.com/Hany-Zamalkawy/paradise-nursery-shopping-cart",
    icon: "shopping_cart"
  }
];

export const arFeaturedSystems: Project[] = arProjectsCatalog.filter(
  (p) => p.tier === "featured"
);

export const arServices: Service[] = [
  {
    id: "srv-fullstack",
    title: "تطوير وهندسة برمجيات الويب الشاملة (Full-Stack)",
    tagline:
      "بناء تطبيقات ويب مرنة وعالية الكفاءة والسرعة من الواجهات وحتى خوادم الباك إند.",
    category: "Full-Stack",
    description:
      "تصميم وتنفيذ تطبيقات الويب الحديثة والمتكاملة بدءاً من واجهات React وTypeScript المتجاوبة وحتى واجهات برمجة التطبيقات الخلفية المعبأة بالحاويات والنشر الإنتاجي الموثوق.",
    deliverables: [
      "تطبيقات الصفحة الواحدة (SPA) ولوحات التحكم التفاعلية",
      "بناء واجهات برمجة التطبيقات الخلفية (Node.js/Express و FastAPI)",
      "هندسة واجهات قائمة على المكونات بـ TypeScript و React و Redux Toolkit",
      "تحسين الأداء وسرعة الاستجابة ودعم الواجهات ثنائية اللغة (RTL/LTR)"
    ],
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "FastAPI"],
    icon: "Layers"
  },
  {
    id: "srv-data-eng",
    title: "هندسة البيانات ومعمارية Lakehouse",
    tagline:
      "خطوط معالجة ETL/ELT بنمط الميداليون، وتنسيق dbt/Airflow، ومستودعات Star/Snowflake التحليلية.",
    category: "Data Engineering",
    description:
      "تصميم خطوط بيانات ومستودعات تحليلية موثوقة استناداً لتخصص مبادرة DEPI (الدفعة R5)، لتحويل البيانات الخام والمستندات وقواعد البيانات التشغيلية إلى أصول تحليلية جاهزة لذكاء الأعمال.",
    deliverables: [
      "خطوط معالجة ETL/ELT بنمط Medallion (Airflow و dbt و Spark)",
      "نمذجة مستودعات Star/Snowflake مع تتبع التغييرات الزمنية SCD2",
      "أنظمة استخراج البيانات المؤتمتة (Scraping) وOCR وتنظيف البيانات",
      "لوحات ذكاء الأعمال Power BI ونماذج البيانات التحليلية"
    ],
    techStack: ["Python", "PostgreSQL", "dbt", "Apache Airflow", "Apache Spark", "Power BI"],
    icon: "Database"
  },
  {
    id: "srv-python-backend",
    title: "حلول بايثون المتقدمة وهندسة النظم الخلفية",
    tagline:
      "خدمات FastAPI و Flask عالية الإنتاجية، وطبقات المصادقة، وتحسين الأداء المعماري.",
    category: "Python & Architecture",
    description:
      "تطوير خدمات خلفية معبأة بالحاويات بلغة بايثون وفق مبادئ SOLID وعقود OpenAPI وتنفيذ المهام الخلفية الموثوقة.",
    deliverables: [
      "خدمات مصغرة وواجهات REST APIs فائقة الأداء بـ FastAPI و Flask",
      "توثيق OpenAPI / Swagger والتحقق الصارم من المخططات",
      "تكامل Supabase Auth وأمان JWT وطبقات حماية المسارات",
      "تنسيق المهام الخلفية غير المتزامنة وتقليل زمن الاستجابة"
    ],
    techStack: ["Python", "FastAPI", "Flask", "Docker", "PostgreSQL", "Swagger / OpenAPI"],
    icon: "Terminal"
  },
  {
    id: "srv-ai-agent",
    title: "أنظمة الذكاء الاصطناعي و RAG والأتمتة الذكية",
    tagline:
      "تكاملات نماذج اللغة، البحث الدلالي بـ pgvector، خوادم MCP، ونماذج تعلم الآلة التنبؤية.",
    category: "AI & Cloud",
    description:
      "توظيف الخبرة العملية من FlyRank AI وبرنامج جامعة طوكيو GCI لبناء تدفقات ذكاء اصطناعي قابلة للتتبع، وتكاملات Anthropic Claude وMCP، ومنصات RAG، وخطوط تعلم الآلة الجدولية.",
    deliverables: [
      "تكاملات Anthropic Claude API و Vertex AI و Amazon Bedrock",
      "بناء خوادم بروتوكول سياق النماذج (MCP) وتدفقات الوكلاء الموثوقة",
      "محركات البحث الدلالي والـ RAG بالعربية والإنجليزية عبر PostgreSQL و pgvector",
      "نماذج تعلم الآلة التنبؤية (CatBoost و XGBoost و Scikit-learn)"
    ],
    techStack: ["Anthropic Claude API", "MCP", "pgvector", "RAG", "CatBoost", "XGBoost"],
    icon: "Sparkles"
  },
  {
    id: "srv-db-optimization",
    title: "هندسة قواعد البيانات وتحسين الاستعلامات",
    tagline:
      "تخزين علائقي ومتجه قابل للتوسع، وضبط الفهارس، ومخططات عالية الموثوقية.",
    category: "Data Engineering",
    description:
      "تصميم قواعد بيانات علائقية ومتجهة (PostgreSQL 16 وpgvector وSQLite وMongoDB)، وتحليل خطط الاستعلام وضبط الفهارس لضمان استجابة فائقة السرعة.",
    deliverables: [
      "نمذجة قواعد البيانات العلائقية (SQL) والمتجهة (pgvector)",
      "تحليل خطط تنفيذ الاستعلامات وتحسين الفهارس",
      "استراتيجيات الترحيل وتأريخ النسخ SCD2",
      "إدارة العمليات التبادلية الآمنة وتجمعات الاتصال"
    ],
    techStack: ["PostgreSQL 16", "pgvector", "SQLite", "SQL", "Star / Snowflake Schema"],
    icon: "Server"
  },
  {
    id: "srv-cloud-devops",
    title: "النشر السحابي وأتمتة العمليات (DevOps & CI/CD)",
    tagline:
      "حاويات Docker، ومسارات التكامل والنشر المستمر، واستقرار البنية السحابية.",
    category: "AI & Cloud",
    description:
      "تجهيز التطبيقات للانتقال السلس نحو بيئة الإنتاج عبر الحاويات البرمجية Docker وخطوط GitHub Actions والنشر على Google Cloud Run وVercel.",
    deliverables: [
      "تعبئة التطبيقات بالحاويات عبر Docker و Docker Compose",
      "أتمتة مسارات CI/CD عبر GitHub Actions",
      "النشر السحابي وإعداد البيئات على Google Cloud Run و Vercel",
      "نقاط فحص الجاهزية التشغيلية وتأمين الإعدادات"
    ],
    techStack: ["Docker", "Google Cloud Run", "Git & GitHub", "GitHub Actions", "Vite"],
    icon: "Cloud"
  }
];
