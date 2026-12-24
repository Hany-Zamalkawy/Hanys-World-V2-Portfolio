import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Archive, X, GitBranch } from "lucide-react";
import { Project, Skill, ArchiveGroup } from "../types";
import { uiTranslations } from "../translations";
import { matchesSelectedSkill } from "../utils/skillMatch";

interface ProjectsShowcaseProps {
  projects: Project[];
  selectedSkill: Skill | null;
  onSelectSkill: (skill: Skill | null) => void;
  lang: "en" | "ar";
}

type FilterTab = "all" | "flagship" | "data-ml" | "fullstack-api";

const DATA_ML_FLAGSHIPS = new Set(["sys-bawsalat-al-adl"]);
const FULLSTACK_FLAGSHIPS = new Set(["sys-branchline", "sys-hanys-world-v2"]);

function matchesFilterTab(project: Project, tab: FilterTab): boolean {
  if (tab === "all") return true;
  if (tab === "flagship") return project.tier === "featured";
  if (tab === "data-ml") {
    return (
      project.showcaseCategory === "data-ml" ||
      DATA_ML_FLAGSHIPS.has(project.id)
    );
  }
  if (tab === "fullstack-api") {
    return (
      project.showcaseCategory === "fullstack-api" ||
      FULLSTACK_FLAGSHIPS.has(project.id)
    );
  }
  return true;
}

export default function ProjectsShowcase({
  projects,
  selectedSkill,
  onSelectSkill,
  lang,
}: ProjectsShowcaseProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [highlightedArchiveId, setHighlightedArchiveId] = useState<string | null>(
    null
  );
  const t = uiTranslations[lang];

  const featuredAll = projects.filter((p) => p.tier === "featured");
  const archiveAll = projects.filter((p) => p.tier === "archive");

  const visibleFeatured = featuredAll.filter(
    (p) =>
      matchesFilterTab(p, activeTab) && matchesSelectedSkill(p.skills, selectedSkill)
  );

  const visibleArchive = archiveAll.filter(
    (p) =>
      matchesFilterTab(p, activeTab) && matchesSelectedSkill(p.skills, selectedSkill)
  );

  // Auto-open archive when an active skill filter matches archived projects
  useEffect(() => {
    if (selectedSkill && visibleArchive.length > 0) {
      setArchiveOpen(true);
    }
  }, [selectedSkill, visibleArchive.length]);

  const filterTabs: { key: FilterTab; label: string; count: number }[] = [
    {
      key: "all",
      label: t.filterAll,
      count: projects.filter((p) => matchesSelectedSkill(p.skills, selectedSkill)).length,
    },
    {
      key: "flagship",
      label: t.filterFlagship,
      count: featuredAll.filter((p) => matchesSelectedSkill(p.skills, selectedSkill)).length,
    },
    {
      key: "data-ml",
      label: t.filterDataMl,
      count: projects.filter(
        (p) =>
          matchesFilterTab(p, "data-ml") &&
          matchesSelectedSkill(p.skills, selectedSkill)
      ).length,
    },
    {
      key: "fullstack-api",
      label: t.filterFullstackApi,
      count: projects.filter(
        (p) =>
          matchesFilterTab(p, "fullstack-api") &&
          matchesSelectedSkill(p.skills, selectedSkill)
      ).length,
    },
  ];

  const archiveGroups: { key: ArchiveGroup; label: string }[] = [
    { key: "core", label: t.archiveGroupCore },
    { key: "depi", label: t.archiveGroupDepi },
    { key: "fullstack-ibm", label: t.archiveGroupFullstack },
  ];

  const getAccentStyles = (index: number, showcaseCategory: Project["showcaseCategory"]) => {
    if (showcaseCategory === "flagship") {
      return {
        text: "text-[#4be277]",
        hoverIcon: "group-hover:text-[#4be277]",
        hoverTitle: "group-hover:text-[#4be277]",
      };
    }
    if (showcaseCategory === "data-ml") {
      return {
        text: "text-teal-400",
        hoverIcon: "group-hover:text-teal-400",
        hoverTitle: "group-hover:text-teal-400",
      };
    }
    return index % 2 === 0
      ? {
          text: "text-cyan-400",
          hoverIcon: "group-hover:text-cyan-400",
          hoverTitle: "group-hover:text-cyan-400",
        }
      : {
          text: "text-emerald-400",
          hoverIcon: "group-hover:text-emerald-400",
          hoverTitle: "group-hover:text-emerald-400",
        };
  };

  const handleJumpToRelatedArchive = (targetId: string) => {
    if (activeTab === "flagship") {
      setActiveTab("all");
    }
    setArchiveOpen(true);
    setHighlightedArchiveId(targetId);
    window.setTimeout(() => {
      const el = document.getElementById(`archive-card-${targetId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
    window.setTimeout(() => {
      setHighlightedArchiveId(null);
    }, 3200);
  };

  return (
    <motion.section
      id="systems"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Section Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[#4be277] text-xs font-semibold tracking-wider">
            {t.systemsKicker}
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {t.systemsTitle}
          </h2>
          <a
            className="font-mono text-xs text-[#4be277] hover:text-emerald-300 flex items-center gap-1.5 transition-colors group cursor-pointer"
            href="https://github.com/Hany-Zamalkawy"
            target="_blank"
            rel="noreferrer"
          >
            <span>{t.viewAllGithub}</span>
            <span className="material-symbols-outlined text-[15px] group-hover:translate-x-0.5 transition-transform">
              {lang === "ar" ? "arrow_back" : "arrow_forward"}
            </span>
          </a>
        </div>

        {/* Filter Tabs + Active Skill Filter Pill */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label={
              lang === "en" ? "Filter projects by domain" : "تصفية المشاريع حسب التخصص"
            }
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#4be277]/15 border-[#4be277]/60 text-[#4be277] font-semibold"
                      : "bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
                  }`}
                  id={`projects-tab-${tab.key}`}
                >
                  {tab.label}{" "}
                  <span className="text-[10px] opacity-75">({tab.count})</span>
                </button>
              );
            })}
          </div>

          {selectedSkill && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-[#4be277]/40 font-mono text-xs self-start">
              <span className="text-[#4be277]">
                {t.filteringBy}: {selectedSkill.name}
              </span>
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label={t.clearFilter}
                title={t.clearFilter}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Empty State when neither Featured nor Archive matches */}
      {visibleFeatured.length === 0 && visibleArchive.length === 0 && (
        <div className="card-surface rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-zinc-400 font-mono">{t.noMatchingProjects}</p>
          <div className="flex items-center justify-center gap-3">
            {activeTab !== "all" && (
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono text-white transition-colors cursor-pointer"
              >
                {t.filterAll}
              </button>
            )}
            {selectedSkill && (
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-mono text-[#4be277] transition-colors cursor-pointer"
              >
                {t.clearFilter}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Tier 1: Featured Flagship Systems Grid */}
      {visibleFeatured.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleFeatured.map((proj, idx) => {
            const styles = getAccentStyles(idx, proj.showcaseCategory);
            const isOddLast =
              visibleFeatured.length % 2 === 1 && idx === visibleFeatured.length - 1;
            const hasDistinctLive = Boolean(proj.link && proj.link !== proj.github);

            return (
              <motion.article
                key={proj.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`card-surface rounded-2xl p-7 flex flex-col justify-between group transition-all hover:border-emerald-500/30 ${
                  isOddLast ? "md:col-span-2" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-semibold tracking-wider uppercase ${styles.text}`}
                      >
                        {proj.badge || proj.category}
                      </span>
                      {proj.date && (
                        <span className="text-[11px] font-mono text-zinc-500">
                          · {proj.date}
                        </span>
                      )}
                    </div>
                    <span
                      className={`material-symbols-outlined text-zinc-500 ${styles.hoverIcon} transition-colors shrink-0`}
                    >
                      {proj.icon || "terminal"}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold text-white leading-snug ${styles.hoverTitle} transition-colors`}
                  >
                    {proj.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Cross-link Evolution Note (e.g. Bawsalat Al-Adl -> Project Mizan) */}
                  {proj.relatedProjectId && proj.relatedNote && (
                    <button
                      type="button"
                      onClick={() => handleJumpToRelatedArchive(proj.relatedProjectId!)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-teal-300/90 hover:text-[#4be277] transition-colors cursor-pointer"
                    >
                      <GitBranch className="w-3.5 h-3.5 shrink-0" />
                      <span className="underline underline-offset-4 decoration-teal-500/40">
                        {proj.relatedNote}
                      </span>
                    </button>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.skills.map((skill) => {
                      const isMatched =
                        selectedSkill !== null &&
                        matchesSelectedSkill([skill], selectedSkill);
                      return (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                            isMatched
                              ? "bg-[#4be277]/15 text-[#4be277] border-[#4be277]/50 font-semibold"
                              : "bg-white/[0.04] text-zinc-300 border-white/[0.05] hover:border-emerald-500/30 hover:text-white"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <span className={`font-mono text-xs ${styles.text}`}>
                    {proj.role || "Core Maintainer"}
                  </span>

                  <div className="flex flex-wrap items-center gap-4">
                    {hasDistinctLive && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-[#4be277] hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{t.liveSystem}</span>
                        <span className="material-symbols-outlined text-[14px]">
                          open_in_new
                        </span>
                      </a>
                    )}
                    {proj.secondaryGithub && (
                      <a
                        href={proj.secondaryGithub}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-zinc-400 hover:text-teal-300 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{proj.secondaryGithubLabel || "Companion Repo"}</span>
                        <span className="material-symbols-outlined text-[14px]">
                          north_east
                        </span>
                      </a>
                    )}
                    <a
                      href={proj.github || "https://github.com/Hany-Zamalkawy"}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-zinc-300 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>{t.sourceSpecs}</span>
                      <span className="material-symbols-outlined text-[14px]">
                        north_east
                      </span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Tier 2: Collapsible Engineering Archive Drawer */}
      {visibleArchive.length > 0 && (
        <div className="rounded-2xl border border-white/[0.09] bg-[#0a0e17]/80 overflow-hidden">
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            aria-controls="engineering-archive-drawer"
            className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer"
            id="archive-drawer-toggle"
          >
            <div className="flex items-center gap-3 text-start">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-[#4be277] shrink-0">
                <Archive className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-xs sm:text-sm font-semibold text-white flex flex-wrap items-center gap-2">
                  <span>
                    {archiveOpen ? t.archiveToggleClose : t.archiveToggleOpen}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/25 text-[11px] text-[#4be277]">
                    {visibleArchive.length}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {lang === "en"
                    ? "DEPI data pipelines, approved freelance gigs, IBM capstones, and earlier production releases."
                    : "مشاريع DEPI لهندسة البيانات، ومشاريع العمل الحر المعتمدة، ومشاريع IBM، والإصدارات السابقة."}
                </p>
              </div>
            </div>
            <span className="text-zinc-400 shrink-0">
              {archiveOpen ? (
                <ChevronUp className="w-5 h-5 text-[#4be277]" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {archiveOpen && (
              <motion.div
                id="engineering-archive-drawer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border-t border-white/[0.07]"
              >
                <div className="p-6 space-y-8">
                  {archiveGroups.map((group) => {
                    const groupItems = visibleArchive.filter(
                      (p) => (p.archiveGroup || "core") === group.key
                    );
                    if (groupItems.length === 0) return null;

                    return (
                      <div key={group.key} className="space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-400 font-semibold">
                            // {group.label} ({groupItems.length})
                          </span>
                          <div className="h-px flex-1 bg-white/[0.06]" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {groupItems.map((proj) => {
                            const hasDistinctLive = Boolean(
                              proj.link && proj.link !== proj.github
                            );
                            const isHighlighted = highlightedArchiveId === proj.id;

                            return (
                              <div
                                key={proj.id}
                                id={`archive-card-${proj.id}`}
                                className={`rounded-xl p-5 bg-[#0d131f]/75 border transition-all flex flex-col justify-between gap-4 ${
                                  isHighlighted
                                    ? "border-[#4be277] ring-1 ring-[#4be277]/40 bg-emerald-950/30"
                                    : "border-white/[0.06] hover:border-emerald-500/30"
                                }`}
                              >
                                <div className="space-y-2.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/90">
                                      {proj.badge || proj.category}
                                      {proj.date ? ` · ${proj.date}` : ""}
                                    </span>
                                    <span className="material-symbols-outlined text-[18px] text-zinc-500">
                                      {proj.icon || "code"}
                                    </span>
                                  </div>
                                  <h4 className="text-sm font-bold text-white leading-snug">
                                    {proj.title}
                                  </h4>
                                  <p className="text-xs text-zinc-400 leading-relaxed">
                                    {proj.description}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 pt-1">
                                    {proj.skills.map((skill) => {
                                      const isMatched =
                                        selectedSkill !== null &&
                                        matchesSelectedSkill([skill], selectedSkill);
                                      return (
                                        <span
                                          key={skill}
                                          className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                                            isMatched
                                              ? "bg-[#4be277]/15 text-[#4be277] border-[#4be277]/50 font-semibold"
                                              : "bg-white/[0.03] text-zinc-300 border-white/[0.05]"
                                          }`}
                                        >
                                          {skill}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </div>

                                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                                  <span className="font-mono text-[11px] text-zinc-500">
                                    {proj.role || "Engineer"}
                                  </span>
                                  <div className="flex items-center gap-3">
                                    {hasDistinctLive && (
                                      <a
                                        href={proj.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="font-mono text-[11px] text-[#4be277] hover:text-emerald-300 inline-flex items-center gap-1"
                                      >
                                        <span>{t.liveSystem}</span>
                                        <span className="material-symbols-outlined text-[13px]">
                                          open_in_new
                                        </span>
                                      </a>
                                    )}
                                    {proj.github && (
                                      <a
                                        href={proj.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="font-mono text-[11px] text-zinc-300 hover:text-white inline-flex items-center gap-1"
                                      >
                                        <span>{t.sourceSpecs}</span>
                                        <span className="material-symbols-outlined text-[13px]">
                                          north_east
                                        </span>
                                      </a>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
}
