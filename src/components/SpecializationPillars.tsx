import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Grid, X } from "lucide-react";
import { specializationPillars } from "../data";
import { Skill } from "../types";
import { uiTranslations } from "../translations";
import SkillsSection from "./SkillsSection";

interface SpecializationPillarsProps {
  skills: Skill[];
  selectedSkill: Skill | null;
  onSelectSkill: (skill: Skill | null) => void;
  matchedRolesCount: number;
  matchedProjectsCount: number;
  lang: "en" | "ar";
}

export default function SpecializationPillars({
  skills,
  selectedSkill,
  onSelectSkill,
  matchedRolesCount,
  matchedProjectsCount,
  lang,
}: SpecializationPillarsProps) {
  const [activeTab, setActiveTab] = useState<"pillars" | "matrix">("pillars");
  const t = uiTranslations[lang];

  return (
    <motion.section
      id="specialization"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Section Header + Mode Tabs */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[#4be277] text-xs font-semibold tracking-wider">
            {t.specializationKicker}
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              {t.specializationTitle}
            </h2>
            <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
              {t.specializationSubtitle}
            </p>
          </div>

          {/* Accessible View Switcher Tabs */}
          <div
            role="tablist"
            aria-label={
              lang === "en"
                ? "Specialization view mode"
                : "وضع عرض التخصص والمهارات"
            }
            className="inline-flex p-1 rounded-xl bg-[#0a0e17] border border-white/10 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "pillars"}
              onClick={() => setActiveTab("pillars")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activeTab === "pillars"
                  ? "bg-[#4be277]/15 text-[#4be277] border border-[#4be277]/40 font-semibold"
                  : "text-zinc-400 hover:text-white border border-transparent"
              }`}
              id="spec-tab-pillars"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.dualPillarTab}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "matrix"}
              onClick={() => setActiveTab("matrix")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activeTab === "matrix"
                  ? "bg-[#4be277]/15 text-[#4be277] border border-[#4be277]/40 font-semibold"
                  : "text-zinc-400 hover:text-white border border-transparent"
              }`}
              id="spec-tab-matrix"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{t.skillsMatrixTab}</span>
              <span className="text-[10px] opacity-75">({skills.length})</span>
            </button>
          </div>
        </div>

        {/* Active Skill Banner visible even on Pillars tab */}
        {activeTab === "pillars" && selectedSkill && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-emerald-950/50 border border-[#4be277]/35">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="text-[#4be277] font-semibold">
                {t.filteringBy}: {selectedSkill.name}
              </span>
              <span className="text-zinc-500">·</span>
              <a
                href="#experience"
                className="text-zinc-300 hover:text-[#4be277] underline underline-offset-2"
              >
                {lang === "en"
                  ? `${matchedRolesCount} matching roles`
                  : `${matchedRolesCount} خبرات مطابقة`}
              </a>
              <span className="text-zinc-500">·</span>
              <a
                href="#systems"
                className="text-zinc-300 hover:text-[#4be277] underline underline-offset-2"
              >
                {lang === "en"
                  ? `${matchedProjectsCount} matching projects`
                  : `${matchedProjectsCount} مشاريع مطابقة`}
              </a>
            </div>
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-300 hover:text-white px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>{t.clearFilter}</span>
            </button>
          </div>
        )}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "pillars" ? (
          <motion.div
            key="pillars-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specializationPillars.map((pillar) => {
                const isEmerald = pillar.accentColor === "emerald";
                return (
                  <motion.div
                    key={pillar.id}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="card-surface rounded-2xl p-7 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              isEmerald
                                ? "bg-emerald-500/10 border border-emerald-500/20 text-[#4be277]"
                                : "bg-teal-500/10 border border-teal-500/20 text-teal-400"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[20px]">
                              {pillar.icon}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {lang === "en" ? pillar.titleEn : pillar.titleAr}
                            </h3>
                            <p className="text-xs text-zinc-400 font-mono">
                              {lang === "en" ? pillar.subtitleEn : pillar.subtitleAr}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-medium border ${
                            isEmerald
                              ? "bg-emerald-500/10 text-[#4be277] border-emerald-500/20"
                              : "bg-teal-500/10 text-teal-400 border-teal-500/20"
                          }`}
                        >
                          {pillar.badge}
                        </span>
                      </div>

                      <p className="text-zinc-400 text-sm mt-5 leading-relaxed">
                        {lang === "en" ? pillar.descriptionEn : pillar.descriptionAr}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-6">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-300 font-mono text-xs transition-colors ${
                              isEmerald
                                ? "hover:border-emerald-500/40 hover:text-white"
                                : "hover:border-teal-500/40 hover:text-white"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Subtle Prompt to Open Full Interactive Matrix */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab("matrix")}
                className="font-mono text-xs text-[#4be277] hover:text-emerald-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>
                  {lang === "en"
                    ? `Explore all ${skills.length} skills & cross-filter portfolio`
                    : `استكشف كافة الـ ${skills.length} مهارة وصفِّ المعرض تفاعلياً`}
                </span>
                <span className="material-symbols-outlined text-[15px]">
                  {lang === "ar" ? "arrow_back" : "arrow_forward"}
                </span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="matrix-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <SkillsSection
              skills={skills}
              selectedSkill={selectedSkill}
              onSelectSkill={onSelectSkill}
              matchedRolesCount={matchedRolesCount}
              matchedProjectsCount={matchedProjectsCount}
              lang={lang}
              embedded
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
