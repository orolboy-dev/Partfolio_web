import React, { useEffect, useState } from "react";
import { contactInfo, translations } from "../data/portfolioData";
import GitHubIcon from "./GitHubIcon";

const LANGS = ["uz", "ru", "en"];

export default function Navbar({ lang, setLang }) {
  const t = translations[lang].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t.about },
    { href: "#services", label: t.services },
    { href: "#projects", label: t.projects },
    { href: "#footer", label: t.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 bg-[#F7F7F5]/85 backdrop-blur-md border-b ${
        scrolled ? "border-[#0F3D2E]/10 shadow-sm" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        <a href="#" className="text-base font-extrabold tracking-tight text-[#0F3D2E]">
          O&apos;rolboy<span className="text-[#F97316]">.dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#0F3D2E]/85">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-[#F97316]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label="Til" className="flex items-center rounded-full bg-[#0F3D2E]/10 p-0.5">
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold uppercase leading-none transition-colors ${
                  lang === code ? "bg-[#0F3D2E] text-white" : "text-[#0F3D2E] hover:text-[#F97316]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-3.5 py-1.5 text-[11px] font-semibold leading-none text-white transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menyu"
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F3D2E]/10 text-[#0F3D2E]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col border-t border-[#0F3D2E]/10 bg-[#F7F7F5]/95 backdrop-blur-md px-5 py-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm font-semibold text-[#0F3D2E] hover:text-[#F97316]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
