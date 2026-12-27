import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { contactInfo, translations } from "../data/portfolioData";

export default function Footer({ lang = "uz" }) {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef(null);
  const t = translations[lang] || translations.uz;
  const heroT = t.hero;
  const footerT = t.footer;

  useGsapAnimation(footerRef, (scope) => {
    gsap.from(scope.querySelectorAll(".footer-reveal"), {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 90%", once: true },
    });
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="w-full bg-[#0F3D2E] text-white px-6 sm:px-12 lg:px-16 py-12"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="footer-reveal">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
            {footerT.ctaTitle}
          </h3>
          <p className="text-xs sm:text-sm text-white/75">
            © 2026 {heroT.name}. {footerT.rights}
          </p>
        </div>

        <div className="footer-reveal flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] hover:scale-105 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 cursor-pointer"
          >
            {copied ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            )}
            <span>{copied ? heroT.copied : contactInfo.email}</span>
          </button>

          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:scale-105 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={contactInfo.telegram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] hover:bg-[#1C8BC2] hover:scale-105 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M21.94 3.66 18.7 19.02c-.24 1.09-.89 1.36-1.8.85l-4.98-3.67-2.4 2.31c-.27.27-.49.49-1 .49l.36-5.08 9.24-8.35c.4-.36-.09-.56-.62-.2L6.5 13.41l-4.9-1.53c-1.07-.33-1.09-1.07.22-1.58L20.5 2.5c.89-.33 1.67.2 1.44 1.16z" />
            </svg>
            <span>Telegram</span>
          </a>
        </div>
      </div>
    </footer>
  );
}