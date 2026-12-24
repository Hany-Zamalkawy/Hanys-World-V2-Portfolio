import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Code2, Cloud, Database, X, Sparkles, Code, Wrench } from "lucide-react";
import { Skill, SkillCategory } from "../types";
import { uiTranslations } from "../translations";

interface SkillsSectionProps {
  skills: Skill[];
  selectedSkill: Skill | null;
  onSelectSkill: (skill: Skill | null) => void;
  matchedRolesCount?: number;
  matchedProjectsCount?: number;
  lang: "en" | "ar";
  embedded?: boolean;
}

type CategoryFilter = "All" | SkillCategory;

export default function SkillsSection({
  skills,
  selectedSkill,
  onSelectSkill,
  matchedRolesCount = 0,
  matchedProjectsCount = 0,
  lang,
  embedded = false,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const t = uiTranslations[lang];

  const categories: { key: CategoryFilter; label: string; icon: ReactNode }[] = [
    { key: "All", label: t.all, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { key: "Languages", label: t.languages, icon: <Code className="w-3.5 h-3.5" /> },
    { key: "Front-End", label: t.frontEnd, icon: <Code2 className="w-3.5 h-3.5" /> },
    { key: "Back-End", label: t.backEnd, icon: <Database className="w-3.5 h-3.5" /> },
    { key: "Data Engineering", label: t.dataEngineering, icon: <Cpu className="w-3.5 h-3.5" /> },
    { key: "Cloud & AI", label: t.cloudAI, icon: <Cloud className="w-3.5 h-3.5" /> },
    { key: "Tools", label: t.tools, icon: <Wrench className="w-3.5 h-3.5" /> },
  ];

  const categoryDetails: {
    key: SkillCategory;
    title: string;
    desc: string;
    icon: ReactNode;
  }[] = [
    {
      key: "Languages",
      title: t.languages,
      desc:
        lang === "en"
          ? "Core programming and query languages powering backend services, ETL scripts, and typed UIs."
          : "لغات البرمجة والاستعلام الأساسية لبناء الخوادم وسكربتات البيانات والواجهات المنمّطة.",
      icon: <Code className="w-4 h-4 text-[#4be277]" />,
    },
    {
      key: "Front-End",
      title: t.frontEnd,
      desc:
        lang === "en"
          ? "Component architectures, visual workflow canvases, Redux state slices, and RTL/LTR interfaces."
          : "معماريات المكونات الحديثة، لوحات تدفق العمل التفاعلية، إدارة الحالة بـ Redux، والواجهات ثنائية اللغة.",
      icon: <Code2 className="w-4 h-4 text-[#4be277]" />,
    },
    {
      key: "Back-End",
      title: t.backEnd,
      desc:
        lang === "en"
          ? "High-throughput REST APIs, durable async workflows, Supabase Auth guards, and OpenAPI specs."
          : "واجهات REST APIs عالية الكفاءة، وتدفقات خلفية موثوقة، وحماية المسارات عبر Supabase Auth و OpenAPI.",
      icon: <Database className="w-4 h-4 text-teal-400" />,
    },
    {
      key: "Data Engineering",
      title: t.dataEngineering,
      desc:
        lang === "en"
          ? "Medallion ETL/ELT, dbt & Airflow orchestration, Big Data (Spark/Hadoop), Star/SCD2 schemas, and Power BI."
          : "خطوط Medallion ETL/ELT، وتنسيق dbt وAirflow، والبيانات الضخمة (Spark/Hadoop)، ونماذج Star/SCD2 وPower BI.",
      icon: <Cpu className="w-4 h-4 text-teal-400" />,
    },
    {
      key: "Cloud & AI",
      title: t.cloudAI,
      desc:
        lang === "en"
          ? "Anthropic Claude API, MCP servers, pgvector RAG, gradient-boosted ML (CatBoost/XGBoost), OCR & Cloud Run."
          : "واجهات Claude وMCP، والبحث الدلالي pgvector RAG، ونماذج CatBoost/XGBoost، وOCR والنشر على Cloud Run.",
      icon: <Cloud className="w-4 h-4 text-[#4be277]" />,
    },
    {
      key: "Tools",
      title: t.tools,
      desc:
        lang === "en"
          ? "Containerized Docker workflows, Git/GitHub collaboration, Jupyter diagnostics, and n8n automation."
          : "حاويات Docker، وإدارة الإصدارات بـ Git/GitHub، ودفاتر Jupyter، وأتمتة سير العمل بـ n8n.",
      icon: <Wrench className="w-4 h-4 text-teal-400" />,
    },
  ];

  const handleChipClick = (skill: Skill) => {
    if (selectedSkill?.canonicalKey === skill.canonicalKey) {
      onSelectSkill(null);
    } else {
      onSelectSkill(skill);
    }
  };

  const visibleGroups = categoryDetails.filter(
    (cat) => activeCategory === "All" || activeCategory === cat.key
  );

  return (
    <div className="space-y-6" id={embedded ? "skills-matrix-panel" : "skills"}>
      {/* Category Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div
          role="tablist"
          aria-label={lang === "en" ? "Filter skills by category" : "تصفية المهارات حسب الفئة"}
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.key;
            const count =
              cat.key === "All"
                ? skills.length
                : skills.filter((s) => s.category === cat.key).length;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#4be277]/15 border-[#4be277]/60 text-[#4be277] font-semibold"
                    : "bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
                id={`skills-filter-btn-${cat.key.replace(/\s+/g, "-")}`}
              >
                {cat.icon}
                <span>{cat.label}</span>
                <span className="text-[10px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Active Cross-Filter Banner */}
        {selectedSkill && (
          <div className="flex flex-wrap items-center gap-2.5 bg-emerald-950/60 border border-[#4be277]/40 px-3.5 py-2 rounded-xl">
            <span className="font-mono text-xs text-[#4be277] font-semibold">
              {t.filteringBy}: {selectedSkill.name}
            </span>
            <span className="text-zinc-500 font-mono text-[11px]">|</span>
            <a
              href="#experience"
              className="font-mono text-[11px] text-zinc-300 hover:text-[#4be277] underline underline-offset-2 transition-colors"
            >
              {lang === "en"
                ? `${matchedRolesCount} roles`
                : `${matchedRolesCount} خبرات`}
            </a>
            <span className="text-zinc-600">·</span>
            <a
              href="#systems"
              className="font-mono text-[11px] text-zinc-300 hover:text-[#4be277] underline underline-offset-2 transition-colors"
            >
              {lang === "en"
                ? `${matchedProjectsCount} projects`
                : `${matchedProjectsCount} مشاريع`}
            </a>
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="ltr:ml-1 rtl:mr-1 p-0.5 rounded text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title={t.clearFilter}
              aria-label={t.clearFilter}
              id="skills-clear-filter-btn"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Helper Hint */}
      <p className="text-xs font-mono text-zinc-400">
        {t.techStackDesc}
      </p>

      {/* Skills Category Cards Grid */}
      <div
        className={`grid grid-cols-1 gap-5 ${
          visibleGroups.length === 1
            ? "md:grid-cols-1"
            : visibleGroups.length === 2
            ? "md:grid-cols-2"
            : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((cat) => {
            const list = skills.filter((s) => s.category === cat.key);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                key={cat.key}
                className="card-surface rounded-2xl p-6 flex flex-col justify-between gap-5 border border-white/[0.08] hover:border-emerald-500/30 transition-colors"
                id={`skills-category-card-${cat.key.replace(/\s+/g, "-")}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                        {cat.icon}
                      </div>
                      <h3 className="font-sans text-sm font-bold text-white tracking-wide">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {list.length}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {list.map((skill) => {
                    const isSelected =
                      selectedSkill?.canonicalKey === skill.canonicalKey;
                    return (
                      <button
                        key={skill.canonicalKey}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleChipClick(skill)}
                        className={`px-2.5 py-1.5 rounded-lg border font-mono text-[11px] transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? "bg-[#4be277] border-[#4be277] text-zinc-950 font-bold shadow-md shadow-emerald-500/20"
                            : "bg-white/[0.03] border-white/[0.08] text-zinc-300 hover:border-[#4be277]/50 hover:text-white"
                        }`}
                        id={`skills-chip-${skill.canonicalKey}`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
