import { useState, useEffect, useMemo } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ManifestTerminal from "./components/ManifestTerminal";
import SpecializationPillars from "./components/SpecializationPillars";
import PipelineVisualizer from "./components/PipelineVisualizer";
import ServicesSection from "./components/ServicesSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectsShowcase from "./components/ProjectsShowcase";
import CredentialsSection from "./components/CredentialsSection";
import DispatchConsole from "./components/DispatchConsole";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

import { Profile, Skill } from "./types";
import {
  enProfile,
  arProfile,
  enSkills,
  arSkills,
  enExperiences,
  arExperiences,
  enProjectsCatalog,
  arProjectsCatalog,
  enEducation,
  arEducation,
  enCertifications,
  arCertifications,
  enServices,
  arServices,
} from "./translations";
import { matchesSelectedSkill } from "./utils/skillMatch";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedSkillKey, setSelectedSkillKey] = useState<string | null>(null);

  // Persistent Language State ("en" vs "ar")
  const [lang, setLang] = useState<"en" | "ar">(() => {
    const saved = localStorage.getItem("hany-portfolio-lang");
    return saved === "ar" ? "ar" : "en";
  });

  // Synchronize document dir and lang attributes for natural directionality flow (LTR vs RTL)
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }, [lang]);

  const handleLangToggle = () => {
    setLang((prev) => {
      const next = prev === "en" ? "ar" : "en";
      localStorage.setItem("hany-portfolio-lang", next);
      return next;
    });
  };

  const profile: Profile = lang === "en" ? enProfile : arProfile;
  const currentSkills = lang === "en" ? enSkills : arSkills;
  const currentExperiences = lang === "en" ? enExperiences : arExperiences;
  const currentProjects = lang === "en" ? enProjectsCatalog : arProjectsCatalog;
  const currentEducation = lang === "en" ? enEducation : arEducation;
  const currentCertifications = lang === "en" ? enCertifications : arCertifications;
  const currentServices = lang === "en" ? enServices : arServices;

  const selectedSkill: Skill | null = useMemo(() => {
    if (!selectedSkillKey) return null;
    return (
      currentSkills.find((s) => s.canonicalKey === selectedSkillKey) || null
    );
  }, [currentSkills, selectedSkillKey]);

  const handleSelectSkill = (skill: Skill | null) => {
    setSelectedSkillKey(skill ? skill.canonicalKey : null);
  };

  const matchedRolesCount = useMemo(() => {
    if (!selectedSkill) return currentExperiences.length;
    return currentExperiences.filter((exp) =>
      matchesSelectedSkill(exp.skillsUsed, selectedSkill)
    ).length;
  }, [currentExperiences, selectedSkill]);

  const matchedProjectsCount = useMemo(() => {
    if (!selectedSkill) return currentProjects.length;
    return currentProjects.filter((proj) =>
      matchesSelectedSkill(proj.skills, selectedSkill)
    ).length;
  }, [currentProjects, selectedSkill]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07090e] text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-300 relative">
        {/* Background Architectural Grid Pattern */}
        <div className="fixed inset-0 grid-pattern pointer-events-none z-0 opacity-40" />

        {/* Atmospheric Top Ambient Glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] ambient-glow pointer-events-none z-0" />

        {/* Floating Pill Navigation Bar */}
        <Navbar
          onResumeClick={() => setResumeOpen(true)}
          lang={lang}
          onLangToggle={handleLangToggle}
        />

        {/* Main Content Container */}
        <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-28">
          {/* 00. Hero with Masked Silhouette & Telemetry Strip */}
          <Hero
            profile={profile}
            onResumeClick={() => setResumeOpen(true)}
            lang={lang}
          />

          {/* 01. Profile & Philosophy: Manifest Terminal (#about) */}
          <ManifestTerminal profile={profile} lang={lang} />

          {/* 02. Dual-Pillar Specialization & Interactive Skills Matrix (#specialization) */}
          <SpecializationPillars
            skills={currentSkills}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
            matchedRolesCount={matchedRolesCount}
            matchedProjectsCount={matchedProjectsCount}
            lang={lang}
          />

          {/* 03. Distributed Architecture Workflow Visualizer (#architecture) */}
          <PipelineVisualizer lang={lang} />

          {/* 04. Engineering & Production Services (#services) */}
          <ServicesSection services={currentServices} lang={lang} />

          {/* 05. Professional Track Record & Deployments (#experience) */}
          <ExperienceTimeline
            experiences={currentExperiences}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
            lang={lang}
          />

          {/* 06. 2-Tier Production Codebases & Engineering Archive (#systems) */}
          <ProjectsShowcase
            projects={currentProjects}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
            lang={lang}
          />

          {/* 07. Education & Categorized Industry Credentials (#credentials) */}
          <CredentialsSection
            education={currentEducation}
            certifications={currentCertifications}
            lang={lang}
          />

          {/* 08. Dispatch Console & Direct Contact (#contact) */}
          <DispatchConsole lang={lang} />
        </main>

        {/* Global Executive Footer */}
        <Footer lang={lang} />

        {/* Dynamic jsPDF / Markdown / JSON Resume Compiler Dialog */}
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          profile={profile}
          experiences={currentExperiences}
          education={currentEducation}
          certifications={currentCertifications}
          projects={currentProjects}
          skills={currentSkills}
          lang={lang}
        />
      </div>
    </MotionConfig>
  );
}
