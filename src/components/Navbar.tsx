import React, { useState, useEffect } from "react";
import { FileText, Menu, X, Globe } from "lucide-react";
import { uiTranslations } from "../translations";

interface NavbarProps {
  onResumeClick: () => void;
  lang: "en" | "ar";
  onLangToggle: () => void;
}

export default function Navbar({
  onResumeClick,
  lang,
  onLangToggle,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = uiTranslations[lang];

  const sections = [
    { id: "about", label: t.about },
    { id: "specialization", label: t.specialization },
    { id: "architecture", label: t.architecture },
    { id: "services", label: t.services },
    { id: "experience", label: t.experience },
    { id: "systems", label: t.systems },
    { id: "credentials", label: t.credentials },
    { id: "contact", label: t.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4" id="navbar-root">
      <nav
        aria-label={lang === "en" ? "Primary navigation" : "التنقل الرئيسي"}
        className="flex items-center justify-between gap-3 md:gap-5 px-5 py-2.5 rounded-full bg-[#0d121c]/85 border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/60 max-w-6xl w-full"
      >
        {/* Brand Logo */}
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, "about")}
          className="flex items-center gap-2 group shrink-0"
          id="nav-brand-logo"
        >
          <span className="font-mono text-[#4be277] font-semibold text-sm tracking-tight">&gt;_</span>
          <span className="font-mono text-xs uppercase tracking-wider font-bold text-white group-hover:text-[#4be277] transition-colors">
            Hany's World
          </span>
          <span className="inline-block w-1.5 h-3.5 bg-[#4be277]/80 animate-pulse" aria-hidden="true" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => handleNavClick(e, section.id)}
                className={`text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#4be277] font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
                id={`nav-link-${section.id}`}
              >
                {section.label}
              </a>
            );
          })}
        </div>

        {/* Right CTA cluster */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Availability badge */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/20 text-[11px] font-mono text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4be277]" aria-hidden="true" />
            <span className="whitespace-nowrap">{t.availableBadge}</span>
          </div>

          {/* Bilingual Language Toggle */}
          <button
            type="button"
            onClick={onLangToggle}
            className="px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-white text-xs font-mono transition-all flex items-center gap-1 cursor-pointer"
            title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            id="lang-toggle-btn"
          >
            <Globe className="w-3 h-3 text-[#4be277]" />
            <span className="font-semibold uppercase">{lang === "en" ? "AR" : "EN"}</span>
          </button>

          {/* Dynamic Resume / CV Compiler Trigger */}
          <button
            type="button"
            onClick={onResumeClick}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#4be277] text-zinc-950 text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            id="nav-resume-btn"
            title={
              lang === "en"
                ? "Open Dynamic Resume / CV Compiler (PDF, MD, JSON)"
                : "فتح السيرة الذاتية الديناميكية (PDF / MD / JSON)"
            }
          >
            <FileText className="w-3.5 h-3.5 text-zinc-950" />
            <span className="whitespace-nowrap">{t.resumeBtn}</span>
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-zinc-400 hover:text-white rounded-md bg-white/[0.05] border border-white/10 cursor-pointer"
            id="mobile-nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 inset-x-4 bg-[#0d121c]/95 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-2xl flex flex-col gap-3">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => handleNavClick(e, section.id)}
              className="text-sm font-mono text-zinc-300 hover:text-[#4be277] py-1.5 px-3 rounded-lg hover:bg-white/[0.04] transition-colors"
            >
              {section.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onResumeClick();
            }}
            className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4be277] hover:bg-emerald-300 text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.resumeBtn} (PDF)</span>
          </button>
          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-emerald-300">
            <span>{t.availableBadge}</span>
          </div>
        </div>
      )}
    </header>
  );
}
