import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { translations } from "../data/portfolioData";

const ICON_SHEET = "/dev-icons-3d.png";

// from: entrance start state; rest: final rotation; float: looping idle motion (relative)
const animatedIcons = [
  {
    key: "code",
    bgPos: "0% 0%",
    stepClass: "top-10 left-4 sm:top-12 sm:left-10 lg:left-20",
    from: { x: -112, y: -40, rotation: -12, scale: 0.75 },
    rest: -4,
    float: { y: "-=10", rotation: "+=2" },
    delay: 0,
  },
  {
    key: "terminal",
    bgPos: "100% 0%",
    stepClass: "top-14 right-4 sm:top-16 sm:right-10 lg:right-20",
    from: { x: 112, y: -32, rotation: 12, scale: 0.75 },
    rest: 5,
    float: { y: "+=10", rotation: "-=2" },
    delay: 0.12,
  },
  {
    key: "database",
    bgPos: "0% 100%",
    stepClass: "bottom-12 left-6 sm:bottom-14 sm:left-14 lg:left-28",
    from: { x: -112, y: 40, rotation: -10, scale: 0.75 },
    rest: -3,
    float: { y: "+=10", rotation: "-=2" },
    delay: 0.22,
  },
  {
    key: "cursor",
    bgPos: "100% 100%",
    stepClass: "bottom-10 right-6 sm:bottom-12 sm:right-14 lg:right-28",
    from: { x: 112, y: 48, rotation: 14, scale: 0.75 },
    rest: 6,
    float: { y: "-=10", rotation: "+=2" },
    delay: 0.32,
  },
];

function ClaudeSparkIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5L14.3 9.2L21 11.5L14.3 13.8L12 20.5L9.7 13.8L3 11.5L9.7 9.2L12 2.5Z"
        fill="currentColor"
      />
      <path
        d="M18.8 3.5L19.7 6.1L22.3 7L19.7 7.9L18.8 10.5L17.9 7.9L15.3 7L17.9 6.1L18.8 3.5Z"
        fill="#FDBA74"
      />
    </svg>
  );
}

function BlinkingPipe() {
  return (
    <span
      aria-hidden="true"
      className="inline-block font-bold text-sky-400 animate-pulse select-none ml-0.5"
    >
      |
    </span>
  );
}

// Haqiqiy odam yozish ritmini beruvchi kechikish (ms)
function getHumanDelay(char, nextChar) {
  let delay = 36 + Math.floor(Math.random() * 52);

  if (".!?".includes(char)) {
    delay += 340 + Math.floor(Math.random() * 140);
  } else if (",;:-—".includes(char)) {
    delay += 160 + Math.floor(Math.random() * 85);
  } else if (char === " ") {
    delay += 28 + Math.floor(Math.random() * 40);
  }

  if (Math.random() < 0.05 && nextChar) {
    delay += 130;
  }

  return delay;
}

export default function AboutSection({ lang }) {
  const sectionRef = useRef(null);
  const t = translations[lang].about;
  const cert = t.certificate;

  const fullAboutText =
    t.text ||
    "My name is O'rolboy Jumnazarov, and I am a frontend developer with one year of experience in programming. Using React.js, Tailwind CSS, and modern web technologies, I create user-friendly, attractive, and interactive interfaces. I have developed my skills by working on practical projects such as YouTube Clone, Soat App, TelHub, and Sotibol.uz. My main goal is to keep learning new technologies and create useful products in the digital world.";

  const [typingStarted, setTypingStarted] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    setCharIndex(0);
  }, [lang, fullAboutText]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTypingStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!typingStarted || charIndex >= fullAboutText.length) return;

    const currentChar = fullAboutText[charIndex];
    const nextChar = fullAboutText[charIndex + 1];
    const delay = getHumanDelay(currentChar, nextChar);

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [typingStarted, charIndex, fullAboutText]);

  useGsapAnimation(sectionRef, (scope) => {
    const icons = scope.querySelectorAll(".about-icon");

    const floats = animatedIcons.map((cfg, i) =>
      gsap.to(icons[i], {
        y: cfg.float.y,
        rotation: cfg.float.rotation,
        duration: 6 + i * 0.3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      })
    );

    const tl = gsap.timeline({
      scrollTrigger: { trigger: scope, start: "top 75%", once: true },
    });

    tl.from(".about-title", { y: 30, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0)
      .from(".about-text", { y: 20, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0.1)
      .from(".about-actions", { y: 20, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0.25);

    animatedIcons.forEach((cfg, i) => {
      tl.fromTo(
        icons[i],
        { ...cfg.from, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          rotation: cfg.rest,
          scale: 1,
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
        },
        0.2 + cfg.delay
      );
    });

    tl.call(() => floats.forEach((f) => f.play()));
  }, sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[82vh] w-full overflow-hidden bg-[#F7F7F5] px-6 py-28 flex items-center justify-center"
    >
      {animatedIcons.map((item) => (
        <div
          key={item.key}
          role="img"
          aria-label={item.key}
          style={{
            backgroundImage: `url(${ICON_SHEET})`,
            backgroundSize: "200% 200%",
            backgroundPosition: item.bgPos,
            backgroundRepeat: "no-repeat",
          }}
          className={`about-icon pointer-events-none absolute w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 mix-blend-multiply select-none ${item.stepClass}`}
        />
      ))}

      <div className="relative z-10 max-w-4xl w-full text-center">
        <h2 className="about-title text-4xl sm:text-6xl font-black tracking-tight text-[#0F3D2E] mb-6">
          {t.title}
        </h2>

        {/* Rasmdagi kabi gradient ramkali terminal oynasi */}
        <div className="about-text mb-8 text-left rounded-2xl p-[1.5px] bg-gradient-to-r from-sky-400 via-fuchsia-400/70 to-amber-300/80 shadow-[0_0_28px_rgba(56,189,248,0.22)]">
          <div className="rounded-[14.5px] bg-[#060911] text-slate-200 font-mono overflow-hidden">
            {/* Yuqori panel: chapda 3 ta tugma, o'rtada Portfolio */}
            <div className="grid grid-cols-3 items-center bg-[#0d111a] px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block" />
              </div>
              <div className="text-center text-xs sm:text-sm font-medium text-slate-300 select-none">
                Portfolio
              </div>
              <div />
            </div>

            {/* Ichki qism: ko'k About me va odamdek yoziladigan matn */}
            <div className="p-6 sm:p-8 min-h-[175px]">
              <div className="text-green-600 font-semibold text-base sm:text-lg mb-4">
                About me
              </div>
              <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-200/95 whitespace-pre-line break-words">
                {fullAboutText.slice(0, charIndex)}
                <BlinkingPipe />
              </p>
            </div>
          </div>
        </div>

        <div className="about-actions flex flex-col items-center gap-4">
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-[#0F3D2E] via-[#14532D] to-[#F97316] hover:brightness-110 hover:-translate-y-0.5 px-7 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase text-white shadow-md transition-all duration-300"
          >
            {t.cta}
          </a>

          {cert && (
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3.5 rounded-2xl bg-white/95 hover:bg-white border border-[#0F3D2E]/15 hover:border-[#F97316]/50 px-4 py-2.5 text-left shadow-sm hover:shadow-md transition-all duration-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-sm group-hover:scale-105 transition-transform duration-300">
                <ClaudeSparkIcon className="w-5 h-5" />
              </span>

              <span className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                  {cert.label}
                </span>
                <span className="block text-xs sm:text-sm font-bold text-[#0F3D2E]">
                  {cert.title}
                </span>
              </span>

              <span className="ml-1 inline-flex items-center gap-1 rounded-xl bg-[#0F3D2E]/10 group-hover:bg-[#F97316] group-hover:text-white px-3 py-1.5 text-[11px] font-semibold text-[#0F3D2E] transition-colors duration-300">
                <span>{cert.verifyText}</span>
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}