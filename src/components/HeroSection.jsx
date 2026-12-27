import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import useGsapAnimation from "../hooks/useGsapAnimation";
import GitHubIcon from "./GitHubIcon";
import {
  contactInfo,
  getExperience,
  heroCreative,
  techStack,
  translations,
} from "../data/portfolioData";

const VIDEO_URL = "/video_1024p.mp4";
const SENSITIVITY = 0.8;
const SMOOTHNESS = 0.12; // 0.08 - 0.2 oralig'ida yumshoqlikni sozlash mumkin

export default function HeroSection({ lang = "uz" }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const t = translations[lang].hero;
  const creative = heroCreative[lang] || heroCreative.uz;
  const experience = getExperience(lang);

  useGsapAnimation(sectionRef, (scope) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (videoRef.current) {
      tl.from(videoRef.current, { scale: 1.06, duration: 1.8, ease: "power2.out" }, 0);
    }

    tl.from(scope.querySelectorAll(".hero-badge"), { y: 20, autoAlpha: 0, duration: 0.7, clearProps: "transform" }, 0.2)
      .from(scope.querySelectorAll(".hero-name"), { y: 40, autoAlpha: 0, duration: 0.9, clearProps: "transform" }, 0.35)
      .from(scope.querySelectorAll(".hero-role"), { y: 24, autoAlpha: 0, duration: 0.7, clearProps: "transform" }, 0.55)
      .from(scope.querySelectorAll(".hero-subtitle"), { y: 20, autoAlpha: 0, duration: 0.7, clearProps: "transform" }, 0.7)
      .from(scope.querySelectorAll(".hero-chip"), { y: 14, autoAlpha: 0, duration: 0.5, stagger: 0.04, clearProps: "transform" }, 0.85)
      .from(scope.querySelectorAll(".hero-cta"), { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08, clearProps: "transform" }, 1.0);

    gsap.to(scope.querySelectorAll(".hero-float-tag"), {
      y: -7,
      duration: 2.6,
      stagger: 0.25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  // Sichqoncha harakati bilan videoni silliq "scrub" qilish (faqat hero ko'ringanda va desktopda)
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchDevice) return;

    let prevX = null;
    let targetTime = 0;
    let currentTime = 0;
    let rafId = null;
    let isSeeking = false;

    const syncInitialTime = () => {
      currentTime = video.currentTime || 0;
      targetTime = currentTime;
    };

    const tick = () => {
      if (video.duration && !Number.isNaN(video.duration)) {
        currentTime += (targetTime - currentTime) * SMOOTHNESS;
        const clamped = Math.max(0, Math.min(video.duration, currentTime));

        if (!isSeeking && Math.abs(video.currentTime - clamped) > 0.025) {
          isSeeking = true;
          video.currentTime = clamped;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleSeeked = () => {
      isSeeking = false;
    };

    const handleMouseMove = (e) => {
      if (!video.duration || Number.isNaN(video.duration)) return;

      const rect = section.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!inView) {
        prevX = null;
        return;
      }

      if (prevX === null) {
        prevX = e.clientX;
        return;
      }

      const delta = e.clientX - prevX;
      prevX = e.clientX;

      const offset = -(delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTime = Math.max(0, Math.min(video.duration, targetTime + offset));
    };

    video.addEventListener("loadedmetadata", syncInitialTime);
    video.addEventListener("seeked", handleSeeked);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", syncInitialTime);
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard mavjud emas
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-end lg:items-center justify-start px-5 sm:px-10 lg:px-16 pb-12 lg:pb-10 pt-24"
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[78%_20%] lg:object-[75%_20%] z-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-[3%] top-[22%] w-64 h-64 rounded-full bg-[#F97316]/15 blur-2xl z-[1]"
      />

      <div
        aria-hidden="true"
        className="hero-float-tag pointer-events-none hidden lg:flex items-center justify-center absolute left-[46%] top-[18%] h-11 w-11 rounded-2xl bg-[#0F3D2E] text-[#FDBA74] font-mono text-sm font-bold shadow-md -rotate-6 z-[2]"
      >
        &lt;/&gt;
      </div>
      <div
        aria-hidden="true"
        className="hero-float-tag pointer-events-none hidden lg:flex items-center justify-center absolute right-[5%] top-[20%] h-11 w-11 rounded-2xl bg-[#0F3D2E] text-white font-mono text-xs font-bold shadow-md rotate-6 z-[2]"
      >
        &#123; &#125;
      </div>
      <div
        aria-hidden="true"
        className="hero-float-tag pointer-events-none hidden lg:flex items-center justify-center absolute left-[48%] bottom-[16%] h-11 w-12 rounded-2xl bg-[#F97316] text-white font-mono text-xs font-extrabold shadow-md -rotate-3 z-[2]"
      >
        &gt;_
      </div>

      <div className="relative z-10 w-full max-w-lg lg:max-w-xl text-[#0F3D2E]">
        <div className="hero-badge flex flex-wrap items-center gap-2.5 mb-3">
          <span className="inline-block rounded-full bg-[#F97316] px-3.5 py-1 text-xs font-semibold tracking-wide text-white shadow-sm">
            {t.experienceLabel}: {experience}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D2E]/10 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#0F3D2E]">
            <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
            <span>{creative.status}</span>
          </span>
        </div>

        <h1 className="hero-name text-3xl sm:text-5xl font-bold leading-tight mb-1.5 text-[#0F3D2E] drop-shadow-[0_1px_10px_rgba(247,247,245,0.9)]">
          {t.name}
        </h1>
        <p className="hero-role text-lg sm:text-xl font-semibold text-[#0F3D2E]/90 mb-1.5 drop-shadow-[0_1px_8px_rgba(247,247,245,0.9)]">
          {t.role}
        </p>
        <p className="hero-subtitle text-sm sm:text-base text-[#0F3D2E]/85 mb-4 drop-shadow-[0_1px_8px_rgba(247,247,245,0.9)]">
          {t.subtitle}
        </p>

        <div className="hero-chip flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4 text-xs font-bold text-[#0F3D2E]/85">
          {creative.highlights.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              <span>{item}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="hero-chip rounded-full bg-[#0F3D2E] px-3 py-1 text-[11px] sm:text-xs font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="hero-cta cursor-pointer rounded-full bg-[#F97316] hover:bg-[#EA580C] hover:scale-105 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300"
          >
            {copied ? t.copied : contactInfo.email}
          </button>
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hero-cta inline-flex items-center gap-2 rounded-full bg-[#0F3D2E] hover:bg-[#14532D] hover:scale-105 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="hero-cta flex flex-wrap items-center gap-6 pt-3 border-t border-[#0F3D2E]/15 max-w-md">
          {creative.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-sm sm:text-base font-black text-[#0F3D2E]">{stat.value}</div>
              <div className="text-[11px] font-medium text-[#0F3D2E]/65">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}