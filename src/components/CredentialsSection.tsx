import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Certification, CertificationCategory, Education } from "../types";
import { uiTranslations } from "../translations";

interface CredentialsSectionProps {
  education: Education[];
  certifications: Certification[];
  lang: "en" | "ar";
}

type CertFilter = "All" | CertificationCategory;
const INITIAL_VISIBLE_COUNT = 8;

export default function CredentialsSection({
  education,
  certifications,
  lang,
}: CredentialsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CertFilter>("All");
  const [expanded, setExpanded] = useState(false);
  const t = uiTranslations[lang];

  const filterTabs: { key: CertFilter; label: string; count: number }[] = [
    { key: "All", label: t.certCatAll, count: certifications.length },
    {
      key: "AI & Anthropic",
      label: t.certCatAi,
      count: certifications.filter((c) => c.category === "AI & Anthropic").length,
    },
    {
      key: "Data & ML",
      label: t.certCatData,
      count: certifications.filter((c) => c.category === "Data & ML").length,
    },
    {
      key: "Full-Stack & Cloud",
      label: t.certCatFullstack,
      count: certifications.filter((c) => c.category === "Full-Stack & Cloud")
        .length,
    },
    {
      key: "Business & Programs",
      label: t.certCatBusiness,
      count: certifications.filter((c) => c.category === "Business & Programs")
        .length,
    },
  ];

  const filteredCerts =
    activeCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  const visibleCerts = expanded
    ? filteredCerts
    : filteredCerts.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = filteredCerts.length > INITIAL_VISIBLE_COUNT;

  const handleCategoryChange = (cat: CertFilter) => {
    setActiveCategory(cat);
    setExpanded(false);
  };

  return (
    <motion.section
      id="credentials"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Section Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[#4be277] text-xs font-semibold tracking-wider">
            {t.credentialsKicker}
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <h2 className="text-3xl font-bold text-white tracking-tight">
          {t.credentialsTitle}
        </h2>
      </div>

      {/* Academic Education Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {education.map((edu) => (
          <motion.div
            key={edu.id}
            whileHover={{ y: -2 }}
            className="card-surface rounded-2xl p-6 flex flex-col justify-between gap-4 border border-white/[0.08] hover:border-teal-500/30 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                  <span className="material-symbols-outlined text-[19px]">
                    school
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#4be277] font-medium">
                  {edu.period}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white leading-snug">
                  {edu.school}
                </h3>
                <p className="text-xs text-emerald-300/90 font-medium leading-relaxed">
                  {edu.degree}
                </p>
              </div>
              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="space-y-1.5 pt-2 border-t border-white/[0.06] text-xs text-zinc-400 leading-relaxed">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-teal-400 font-mono shrink-0">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Categorized Credentials Hub */}
      <div className="card-surface rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={
            lang === "en"
              ? "Filter certifications by category"
              : "تصفية الشهادات حسب الفئة"
          }
          className="flex flex-wrap gap-2 pb-4 border-b border-white/[0.07]"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(tab.key)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#4be277]/15 border-[#4be277]/60 text-[#4be277] font-semibold"
                    : "bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
                }`}
                id={`certs-tab-${tab.key.replace(/[^a-zA-Z0-9]+/g, "-")}`}
              >
                {tab.label}{" "}
                <span className="text-[10px] opacity-75">({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Credentials Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleCerts.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-emerald-500/30 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-[#4be277] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">
                    verified
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-zinc-400 font-mono">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.05]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {cert.category}
                </span>
                {cert.credentialId ? (
                  <span className="font-mono text-[11px] text-[#4be277] bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-500/25">
                    ID: {cert.credentialId}
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-emerald-400/80">
                    {lang === "en" ? "VERIFIED CREDENTIAL" : "اعتماد موثق"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Button */}
        {hasMore && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#4be277]/50 text-xs font-mono text-zinc-200 hover:text-[#4be277] transition-all cursor-pointer"
              id="certs-show-more-btn"
            >
              {expanded ? (
                <>
                  <span>{t.showLessCerts}</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>
                    {t.showMoreCerts} ({filteredCerts.length})
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
}
