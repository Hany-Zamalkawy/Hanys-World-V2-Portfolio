import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Experience, Skill } from "../types";
import { uiTranslations } from "../translations";
import { matchesSelectedSkill } from "../utils/skillMatch";

interface ExperienceTimelineProps {
  experiences: Experience[];
  selectedSkill: Skill | null;
  onSelectSkill: (skill: Skill | null) => void;
  lang: "en" | "ar";
}

export default function ExperienceTimeline({
  experiences,
  selectedSkill,
  onSelectSkill,
  lang,
}: ExperienceTimelineProps) {
  const t = uiTranslations[lang];

  const filteredExperiences = selectedSkill
    ? experiences.filter((exp) => matchesSelectedSkill(exp.skillsUsed, selectedSkill))
    : experiences;

  // When unfiltered: 5 primary engineering roles + 4 foundational/training roles in 2x2 bento grid
  const primaryExperiences = selectedSkill
    ? filteredExperiences
    : filteredExperiences.slice(0, 5);
  const auxiliaryExperiences = selectedSkill ? [] : filteredExperiences.slice(5);

  return (
    <motion.section
      id="experience"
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
            {t.experienceKicker}
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {t.experienceTitle}
          </h2>
          {selectedSkill && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-[#4be277]/40 font-mono text-xs self-start">
              <span className="text-[#4be277]">
                {t.filteringBy}: {selectedSkill.name} ({filteredExperiences.length})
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

      {filteredExperiences.length === 0 ? (
        <div className="card-surface rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-zinc-400 font-mono">{t.noMatchingRoles}</p>
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono text-[#4be277] transition-colors cursor-pointer"
          >
            {t.clearFilter}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {primaryExperiences.map((exp, idx) => {
            const isCurrent = exp.isActive || (!selectedSkill && idx === 0);
            return (
              <motion.div
                key={exp.id}
                whileHover={{ y: -2 }}
                className="card-surface rounded-2xl p-6 sm:p-8 transition-all hover:border-emerald-500/30"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        isCurrent ? "bg-[#4be277]" : "bg-zinc-500"
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#4be277] font-medium shrink-0">
                    {exp.period}
                  </span>
                </div>

                <div className="font-mono text-xs text-zinc-400 mt-3 mb-4">
                  {exp.company}
                </div>

                <ul className="space-y-2.5 text-zinc-300 text-sm leading-relaxed">
                  {exp.bullets.map((bullet, bidx) => (
                    <li key={bidx} className="flex items-start gap-2.5">
                      <span className="text-[#4be277] mt-0.5 font-bold font-mono shrink-0">
                        ▹
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-5">
                    {exp.skillsUsed.map((skill) => {
                      const isMatched =
                        selectedSkill !== null &&
                        matchesSelectedSkill([skill], selectedSkill);
                      return (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors ${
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
                )}
              </motion.div>
            );
          })}

          {/* Auxiliary Roles & Foundational Programs Bento Strip */}
          {auxiliaryExperiences.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {auxiliaryExperiences.map((aux) => (
                <motion.div
                  key={aux.id}
                  whileHover={{ y: -2 }}
                  className="card-surface rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-[#4be277] font-medium">
                      {aux.period}
                    </span>
                    <h4 className="text-white font-bold text-sm mt-1">
                      {aux.role}
                    </h4>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">
                      {aux.company}
                    </p>
                    {aux.bullets.length > 0 && (
                      <p className="text-xs text-zinc-300/90 mt-3 leading-relaxed">
                        {aux.bullets[0]}
                      </p>
                    )}
                  </div>

                  {aux.skillsUsed && aux.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-white/[0.05]">
                      {aux.skillsUsed.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.section>
  );
}
