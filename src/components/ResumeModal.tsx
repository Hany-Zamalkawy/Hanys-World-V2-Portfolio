import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  X,
  Copy,
  Check,
  Printer,
  FileDown,
  Terminal,
  Mail,
  Globe,
  MapPin,
  Phone,
  Linkedin
} from "lucide-react";
import {
  Profile,
  Experience,
  Education,
  Certification,
  Project,
  Skill,
  SkillCategory
} from "../types";
import {
  initialProfile,
  experiencesData,
  educationData,
  certificationsData,
  projectsCatalogData,
  skillsData
} from "../data";
import { uiTranslations } from "../translations";
import { jsPDF } from "jspdf";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  projects: Project[];
  skills: Skill[];
  lang: "en" | "ar";
}

const SKILL_CATEGORIES: SkillCategory[] = [
  "Languages",
  "Front-End",
  "Back-End",
  "Data Engineering",
  "Cloud & AI",
  "Tools"
];

export default function ResumeModal({
  isOpen,
  onClose,
  profile,
  experiences,
  education,
  certifications,
  projects,
  skills,
  lang,
}: ResumeModalProps) {
  const [copyFormat, setCopyFormat] = useState<"markdown" | "json">("markdown");
  const [copied, setCopied] = useState(false);
  const t = uiTranslations[lang];

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const featuredProjects = projects.filter((p) => p.tier === "featured");

  // Always compile ATS-clean English PDF using jsPDF built-in Latin fonts so output is crisp regardless of active UI language
  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageHeight = doc.internal.pageSize.getHeight();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 18;
      const contentWidth = pageWidth - margin * 2;
      let y = 16;

      const checkPageBreak = (neededHeight: number) => {
        if (y + neededHeight > pageHeight - margin) {
          doc.addPage();
          y = margin;
          return true;
        }
        return false;
      };

      const writeCenteredText = (text: string, size: number, isBold: boolean) => {
        doc.setFont("helvetica", isBold ? "bold" : "normal");
        doc.setFontSize(size);
        doc.setTextColor(15, 23, 42);
        doc.text(text, pageWidth / 2, y, { align: "center" });
      };

      const writeWrappedText = (
        text: string,
        size: number,
        isBold: boolean,
        indent = 0,
        color: [number, number, number] = [30, 41, 59]
      ) => {
        doc.setFont("helvetica", isBold ? "bold" : "normal");
        doc.setFontSize(size);
        doc.setTextColor(...color);
        const lines: string[] = doc.splitTextToSize(text, contentWidth - indent);
        lines.forEach((line) => {
          checkPageBreak(size * 0.45 + 2);
          doc.text(line, margin + indent, y);
          y += size * 0.36 + 1.1;
        });
      };

      const renderSectionHeader = (title: string) => {
        y += 3.5;
        checkPageBreak(12);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(15, 118, 110);
        doc.text(title, margin, y);
        y += 1.6;
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.3);
        doc.line(margin, y, pageWidth - margin, y);
        y += 4.5;
      };

      // Header
      writeCenteredText("MOUSTAFA HANY AZAB (HANY ZAMLKAWY)", 15, true);
      y += 5.5;
      writeCenteredText(
        `${initialProfile.role} · Business Information Systems (BIS)`,
        9.5,
        true
      );
      y += 4.5;
      writeCenteredText(
        `Alexandria, Egypt (Remote) | +20${initialProfile.phone} | ${initialProfile.email}`,
        8.2,
        false
      );
      y += 4;
      writeCenteredText(
        "github.com/Hany-Zamalkawy | linkedin.com/in/moustafa-hany-azab-4550692b9",
        8.2,
        false
      );
      y += 4;

      // 1. Summary
      renderSectionHeader("PROFESSIONAL SUMMARY");
      writeWrappedText(initialProfile.bio, 8.6, false);

      // 2. Experience
      renderSectionHeader("EXPERIENCE & APPRENTICESHIPS");
      experiencesData.forEach((exp) => {
        checkPageBreak(18);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.2);
        doc.setTextColor(15, 23, 42);
        const headerLines: string[] = doc.splitTextToSize(
          `${exp.role} — ${exp.company}`,
          contentWidth - 42
        );
        doc.text(headerLines[0], margin, y);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(exp.period, pageWidth - margin, y, { align: "right" });
        y += 4;
        if (headerLines.length > 1) {
          headerLines.slice(1).forEach((l) => {
            doc.setFont("helvetica", "bold");
            doc.setFontSize(9.2);
            doc.setTextColor(15, 23, 42);
            doc.text(l, margin, y);
            y += 3.8;
          });
        }

        exp.bullets.forEach((bullet) => {
          checkPageBreak(9);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8.3);
          doc.setTextColor(30, 41, 59);
          doc.text("•", margin + 2.5, y);
          writeWrappedText(bullet, 8.3, false, 6);
        });
        y += 1.8;
      });

      // 3. Featured Systems & Projects
      renderSectionHeader("FEATURED SYSTEMS & ENGINEERING PROJECTS");
      const pdfFeatured = projectsCatalogData.filter((p) => p.tier === "featured");
      pdfFeatured.forEach((proj) => {
        checkPageBreak(16);
        const cleanTitle = proj.title.replace(/\(بوصلة العدل\)\s*/g, "");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        doc.text(`${cleanTitle}${proj.date ? ` (${proj.date})` : ""}`, margin, y);
        y += 3.8;
        writeWrappedText(proj.description, 8.2, false, 2);
        writeWrappedText(
          `Stack: ${proj.skills.join(", ")}${proj.github ? ` | ${proj.github}` : ""}`,
          7.8,
          false,
          2,
          [71, 85, 105]
        );
        y += 1.8;
      });

      // 4. Education
      renderSectionHeader("EDUCATION");
      educationData.forEach((edu) => {
        checkPageBreak(14);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        doc.text(edu.degree, margin, y);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(edu.period, pageWidth - margin, y, { align: "right" });
        y += 3.8;
        writeWrappedText(edu.school, 8.3, false, 0, [51, 65, 85]);
        if (edu.highlights) {
          edu.highlights.forEach((h) => {
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.text("•", margin + 2.5, y);
            writeWrappedText(h, 8, false, 6, [71, 85, 105]);
          });
        }
        y += 1.5;
      });

      // 5. Technical Skills (Dynamically synced from skillsData)
      renderSectionHeader("TECHNICAL SKILLS");
      SKILL_CATEGORIES.forEach((cat) => {
        const catSkills = skillsData
          .filter((s) => s.category === cat)
          .map((s) => s.name)
          .join(", ");
        if (!catSkills) return;
        checkPageBreak(9);
        writeWrappedText(`${cat}: ${catSkills}`, 8.2, false, 0);
      });

      // 6. Certifications & Credentials
      renderSectionHeader("CERTIFICATIONS & CREDENTIALS");
      certificationsData.forEach((cert) => {
        checkPageBreak(7);
        const idPart = cert.credentialId ? ` [ID: ${cert.credentialId}]` : "";
        writeWrappedText(
          `• ${cert.name} — ${cert.issuer} (${cert.date})${idPart}`,
          8.1,
          false,
          1
        );
      });

      doc.save("Moustafa_Hany_Azab_Resume_2026.pdf");
    } catch (err) {
      console.error("PDF generation failed, falling back to window.print", err);
      window.print();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const generateMarkdown = () => {
    const groupedSkillsMd = SKILL_CATEGORIES.map((cat) => {
      const list = skills
        .filter((s) => s.category === cat)
        .map((s) => s.name)
        .join(", ");
      return `- **${cat}**: ${list}`;
    }).join("\n");

    return `# ${profile.name} (${profile.alias || "Hany Zamlkawy"})
**${profile.role}**
*${profile.mission}*

- Email: ${profile.email || "moustfahhany5@gmail.com"}
- Phone: +20${profile.phone || "01228494191"}
- Location: ${profile.location || "Alexandria, Egypt"}
- GitHub: ${profile.githubUrl || "https://github.com/Hany-Zamalkawy"}
- LinkedIn: ${profile.linkedinUrl || "https://www.linkedin.com/in/moustafa-hany-azab-4550692b9/"}

## Summary
${profile.bio}

## Affiliations
${profile.affiliations.join(" · ")}

## Experience
${experiences
  .map(
    (exp) => `### ${exp.role} — ${exp.company}
*${exp.period}*
${exp.bullets.map((b) => `- ${b}`).join("\n")}
${exp.skillsUsed ? `Skills: ${exp.skillsUsed.join(", ")}` : ""}`
  )
  .join("\n\n")}

## Featured Systems
${featuredProjects
  .map(
    (proj) => `- **${proj.title}**${proj.date ? ` (${proj.date})` : ""}: ${proj.description}
  Stack: ${proj.skills.join(", ")}${proj.github ? `\n  Repo: ${proj.github}` : ""}`
  )
  .join("\n")}

## Education
${education
  .map(
    (edu) => `### ${edu.degree}
*${edu.school} (${edu.period})*
${edu.highlights ? edu.highlights.map((h) => `- ${h}`).join("\n") : ""}`
  )
  .join("\n\n")}

## Technical Skills
${groupedSkillsMd}

## Certifications & Credentials
${certifications
  .map(
    (cert) =>
      `- **${cert.name}** — ${cert.issuer} (${cert.date})${
        cert.credentialId ? ` · ID: ${cert.credentialId}` : ""
      }`
  )
  .join("\n")}`;
  };

  const handleCopy = () => {
    const textToCopy =
      copyFormat === "markdown"
        ? generateMarkdown()
        : JSON.stringify(
            { profile, experiences, education, certifications, projects, skills },
            null,
            2
          );

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm print:static print:bg-white print:p-0"
      id="resume-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#0a0e17] border border-white/15 max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl flex flex-col justify-between print:static print:border-none print:max-h-none print:shadow-none print:text-black shadow-2xl"
        id="resume-modal-content"
      >
        {/* Sticky Utility Toolbar */}
        <div className="sticky top-0 bg-[#0d131f]/95 backdrop-blur-xl border-b border-white/10 px-5 sm:px-6 py-4 flex flex-wrap justify-between items-center gap-3 z-10 print:hidden">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#4be277]" />
            <span
              id="resume-modal-title"
              className="font-mono text-xs uppercase tracking-widest text-[#4be277] font-semibold"
            >
              {lang === "en" ? "Dynamic Resume Compiler" : "مُجمِّع السيرة الذاتية الديناميكي"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Format toggle */}
            <div className="flex bg-[#07090e] p-0.5 border border-white/10 rounded-lg">
              <button
                type="button"
                onClick={() => setCopyFormat("markdown")}
                aria-pressed={copyFormat === "markdown"}
                className={`px-2.5 py-1 text-[10px] font-mono rounded-md transition-colors cursor-pointer ${
                  copyFormat === "markdown"
                    ? "bg-emerald-500/20 text-[#4be277]"
                    : "text-zinc-400 hover:text-white"
                }`}
                id="resume-format-markdown-btn"
              >
                MD
              </button>
              <button
                type="button"
                onClick={() => setCopyFormat("json")}
                aria-pressed={copyFormat === "json"}
                className={`px-2.5 py-1 text-[10px] font-mono rounded-md transition-colors cursor-pointer ${
                  copyFormat === "json"
                    ? "bg-emerald-500/20 text-[#4be277]"
                    : "text-zinc-400 hover:text-white"
                }`}
                id="resume-format-json-btn"
              >
                JSON
              </button>
            </div>

            {/* Copy payload button */}
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 border border-white/10 hover:border-emerald-500/40 hover:text-[#4be277] text-zinc-300 font-mono text-[11px] uppercase px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              id="resume-copy-btn"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4be277]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (lang === "en" ? "Copied" : "تم النسخ") : (lang === "en" ? "Copy" : "نسخ")}
            </button>

            {/* Dynamic jsPDF Download Button */}
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="flex items-center gap-1.5 bg-[#4be277] hover:bg-emerald-300 text-zinc-950 font-mono text-[11px] font-bold uppercase px-4 py-1.5 rounded-lg transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
              id="resume-download-pdf-btn"
              title={
                lang === "en"
                  ? "Generate and download updated PDF resume"
                  : "توليد وتحميل السيرة الذاتية المحدثة بصيغة PDF"
              }
            >
              <FileDown className="w-3.5 h-3.5" />
              {lang === "en" ? "Download PDF" : "تحميل PDF"}
            </button>

            {/* Print / Save Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 border border-white/15 hover:border-white/40 hover:bg-white/5 text-zinc-300 hover:text-white font-mono text-[11px] uppercase px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              id="resume-print-pdf-btn"
            >
              <Printer className="w-3.5 h-3.5" />
              {lang === "en" ? "Print" : "طباعة"}
            </button>

            {/* Close modal */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 border border-white/10 text-zinc-400 hover:text-white hover:border-rose-400/50 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
              title={t.close}
              aria-label={t.close}
              id="resume-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Compiler Info Banner */}
        <div className="mx-6 sm:mx-8 mt-5 p-3 bg-emerald-950/30 border border-emerald-500/20 text-xs text-zinc-300 font-mono rounded-xl flex items-start gap-2.5 print:hidden">
          <span className="text-[#4be277] font-bold shrink-0">{t.pdfGuideTitle}:</span>
          <p className="leading-relaxed">{t.pdfGuideText}</p>
        </div>

        {/* Resume Document Canvas */}
        <div
          className="p-6 sm:p-10 space-y-8 text-sm leading-relaxed print:p-0 print:text-black"
          id="resume-printable-document"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          {/* Header section */}
          <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row justify-between items-start gap-4 print:text-black print:border-black/20">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white print:text-black">
                {profile.name}
              </h1>
              <p className="font-mono text-xs sm:text-sm text-[#4be277] font-semibold tracking-wider uppercase print:text-black">
                {profile.role}
              </p>
              <p className="text-zinc-400 text-xs italic print:text-black/70 max-w-md">
                "{profile.mission}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs font-mono text-zinc-300 print:text-black">
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#4be277] print:text-black shrink-0" />
                {profile.email || "moustfahhany5@gmail.com"}
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#4be277] print:text-black shrink-0" />
                +20{profile.phone || "01228494191"}
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#4be277] print:text-black shrink-0" />
                github.com/Hany-Zamalkawy
              </span>
              <span className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 text-[#4be277] print:text-black shrink-0" />
                in/moustafa-hany-azab
              </span>
              <span className="flex items-center gap-2 sm:col-span-2 text-zinc-400 print:text-black">
                <MapPin className="w-3.5 h-3.5 text-[#4be277] print:text-black shrink-0" />
                {lang === "en" ? "Alexandria, Egypt · Remote / Hybrid" : "الإسكندرية، مصر · عمل عن بُعد / هجين"}
              </span>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-2">
            <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
              {lang === "en" ? "Summary Statement" : "الملخص المهني"}
            </h2>
            <p className="text-zinc-300 leading-relaxed font-sans print:text-black/80">
              {profile.bio}
            </p>
          </div>

          {/* Two-column body */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 print:grid print:grid-cols-3 print:gap-6">
            {/* Left column */}
            <div className="space-y-6 md:col-span-1 print:col-span-1">
              {/* Focus Areas */}
              <div className="space-y-2.5">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en" ? "Focus Tracks" : "مسارات التركيز"}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {profile.focus.map((f, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-white/[0.04] border border-white/10 text-[10px] text-zinc-300 font-mono rounded print:text-black print:border-black/20 print:bg-transparent"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dynamic Skills by Category */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en" ? "Technical Skills" : "المهارات التقنية"}
                </h2>
                <div className="space-y-2.5">
                  {SKILL_CATEGORIES.map((cat) => {
                    const list = skills.filter((s) => s.category === cat);
                    if (list.length === 0) return null;
                    return (
                      <div key={cat} className="space-y-0.5">
                        <div className="text-[10px] font-mono text-emerald-400/90 font-semibold print:text-black">
                          {cat}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 leading-relaxed print:text-black/80">
                          {list.map((s) => s.name).join(" · ")}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Academic Timeline */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en" ? "Education" : "المسار الأكاديمي"}
                </h2>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="space-y-1">
                      <div className="text-[10px] font-mono text-[#4be277] print:text-neutral-600">
                        {edu.period}
                      </div>
                      <div className="font-bold text-white text-xs leading-snug print:text-black">
                        {edu.degree}
                      </div>
                      <div className="text-xs text-zinc-400 print:text-black/70">
                        {edu.school}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en"
                    ? `Certifications (${certifications.length})`
                    : `الشهادات والاعتمادات (${certifications.length})`}
                </h2>
                <div className="space-y-2.5 max-h-[340px] overflow-y-auto ltr:pr-1 rtl:pl-1 print:max-h-none print:overflow-visible">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="space-y-0.5">
                      <div className="flex justify-between gap-2 text-[9px] font-mono text-emerald-400/80 print:text-neutral-600">
                        <span>{cert.issuer}</span>
                        <span>{cert.date}</span>
                      </div>
                      <div className="font-medium text-white text-xs leading-tight print:text-black">
                        {cert.name}
                      </div>
                      {cert.credentialId && (
                        <div className="text-[9px] font-mono text-zinc-500 print:text-neutral-600">
                          ID: {cert.credentialId}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-6 md:col-span-2 print:col-span-2">
              {/* Experience */}
              <div className="space-y-5">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en" ? "Experience & Apprenticeships" : "التاريخ المهني والخبرة"}
                </h2>
                <div className="space-y-5">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1.5">
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <div>
                          <h3 className="font-sans text-sm font-bold text-white print:text-black">
                            {exp.role}
                          </h3>
                          <div className="text-xs text-zinc-400 font-medium print:text-black/80">
                            {exp.company}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#4be277] print:text-neutral-600">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="space-y-1 ltr:pl-4 rtl:pr-4 list-disc text-xs text-zinc-300 print:text-black/80">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Systems */}
              <div className="space-y-4 pt-4 border-t border-white/10 print:border-black/20">
                <h2 className="font-mono text-xs text-[#4be277] uppercase tracking-wider font-bold border-b border-white/10 pb-1 print:text-black print:border-black/20">
                  {lang === "en" ? "Featured Flagship Systems" : "أبرز الأنظمة والمشاريع الرئيسية"}
                </h2>
                <div className="space-y-4">
                  {featuredProjects.map((proj) => (
                    <div key={proj.id} className="space-y-1">
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <h3 className="font-sans text-xs font-bold text-white print:text-black">
                          {proj.title}
                        </h3>
                        <span className="font-mono text-[9px] text-[#4be277] print:text-neutral-600">
                          {proj.date || proj.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-300 print:text-black/80 leading-relaxed">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {proj.skills.map((s, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[9px] font-mono text-zinc-400 print:text-neutral-700 bg-white/[0.04] print:bg-transparent px-1.5 py-0.5 rounded border border-white/[0.06] print:border-none"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
