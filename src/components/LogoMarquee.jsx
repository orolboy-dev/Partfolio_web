import React, { useRef } from "react";
import { gsap } from "gsap";
import useGsapAnimation from "../hooks/useGsapAnimation";

const topBrands = [
  {
    name: "Amazon",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 8.5V7a5 5 0 0 1 10 0v1.5"
          stroke="#F97316"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="5"
          y="8.5"
          width="14"
          height="11.5"
          rx="2.5"
          fill="#0F3D2E"
          stroke="#F97316"
          strokeWidth="1.8"
        />
        <path
          d="M9 14.5c1.8 1.5 4.2 1.5 6 0"
          stroke="#FDE68A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Google",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <path
          fill="#EA4335"
          d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
        />
        <path
          fill="#4285F4"
          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
        />
        <path
          fill="#FBBC05"
          d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.3 0 11.1 0 12.5s.6 3.2 1.6 5.1l3.7-2.8z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 24 12 24z"
        />
      </svg>
    ),
  },
  {
    name: "iPhone",
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.8-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.2 1.1-2.3 1.1-2.4-.1 0-2.2-.8-2.2-3.9zM14.2 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z" />
      </svg>
    ),
  },
  {
    name: "Microsoft",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: "PlayStation",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M9.5 4.5v15M9.5 4.5c3.5 0 5.5 1.4 5.5 3.8 0 2.2-1.8 3.5-5.5 3.7"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M3.5 16.5c2.2 1.2 4.8 1.4 7.5.5M14.5 15.5c2.8-.9 5.5-.6 6.5.6 1 1.2-.8 2.8-4.5 3.4"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Tesla",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M4.5 6.5c4.5-1.5 10.5-1.5 15 0l-1.2 2c-3.8-1-8.8-1-12.6 0l-1.2-2z"
          fill="#F97316"
        />
        <path
          d="M12 8.5v11.5M8.5 8.5c.8 3.5 1.8 7.5 3.5 11.5 1.7-4 2.7-8 3.5-11.5"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const bottomBrands = [
  {
    name: "YouTube",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
        <polygon points="10,9 15.5,12 10,15" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"
          stroke="#111827"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M14 4c.8 2.2 2.6 3.7 5 4"
          stroke="#25F4EE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M13.2 4.5c.8 2.2 2.6 3.7 5 4"
          stroke="#FE2C55"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Spotify",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="#1DB954" />
        <path
          d="M7 9.5c3.5-1 7.5-.8 10.5.8M8 12.8c2.9-.8 6.1-.6 8.6.7M9 15.8c2.2-.6 4.6-.4 6.5.6"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Discord",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <rect x="2.5" y="4.5" width="19" height="15" rx="5" fill="#5865F2" />
        <circle cx="9.2" cy="12" r="1.5" fill="#FFFFFF" />
        <circle cx="14.8" cy="12" r="1.5" fill="#FFFFFF" />
        <path
          d="M8.5 15.5c2.2 1.1 4.8 1.1 7 0"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient
            id="igGrad"
            x1="2"
            y1="22"
            x2="22"
            y2="2"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="url(#igGrad)"
          strokeWidth="2.2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="url(#igGrad)"
          strokeWidth="2.2"
        />
        <circle cx="17.2" cy="6.8" r="1.2" fill="url(#igGrad)" />
      </svg>
    ),
  },
  {
    name: "Meta",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M7.5 16.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c2.6 0 4.2 3.2 5.5 5 1.3 1.8 2.9 4 5.5 4 2.5 0 3.5-2 3.5-4.5S19.5 7.5 17 7.5c-2.6 0-4.2 3.2-5.5 5-1.3 1.8-2.9 4-4 4z"
          stroke="#0668E1"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

// Keng ekranlarda ham bo'shliq qolmasligi uchun 2 marta takrorlangan
const repeatedTop = [...topBrands, ...topBrands];
const repeatedBottom = [...bottomBrands, ...bottomBrands];

export default function LogoMarquee() {
  const sectionRef = useRef(null);

  useGsapAnimation(sectionRef, (scope) => {
    gsap.from(scope.querySelectorAll(".marquee-row"), {
      autoAlpha: 0,
      scale: 0.97,
      duration: 0.9,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: { trigger: scope, start: "top 85%", once: true },
    });

    // Chapga uzluksiz aylanish (uzilishsiz)
    gsap.to(scope.querySelectorAll(".track-left"), {
      xPercent: -100,
      duration: 24,
      ease: "none",
      repeat: -1,
    });

    // O'ngga uzluksiz aylanish (uzilishsiz)
    gsap.fromTo(
      scope.querySelectorAll(".track-right"),
      { xPercent: -100 },
      {
        xPercent: 0,
        duration: 24,
        ease: "none",
        repeat: -1,
      }
    );
  });

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#F7F7F5] py-10 space-y-4"
    >
      {/* Yuqori qator (chapga) */}
      <div className="marquee-row flex w-full overflow-hidden">
        <div className="track-left flex shrink-0 items-center gap-4 pr-4 will-change-transform">
          {repeatedTop.map((brand, i) => (
            <div
              key={`top-a-${i}`}
              className="flex shrink-0 items-center rounded-2xl bg-gradient-to-b from-[#16543F] to-[#0A291F] border border-[#F97316]/60 px-5 py-2.5 text-white shadow-md whitespace-nowrap"
            >
              <span className="flex items-center justify-center w-7 h-7">
                {brand.icon}
              </span>
              <span className="mx-3.5 h-5 w-px bg-white/25" />
              <span className="text-sm sm:text-base font-bold tracking-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

        <div
          className="track-left flex shrink-0 items-center gap-4 pr-4 will-change-transform"
          aria-hidden="true"
        >
          {repeatedTop.map((brand, i) => (
            <div
              key={`top-b-${i}`}
              className="flex shrink-0 items-center rounded-2xl bg-gradient-to-b from-[#16543F] to-[#0A291F] border border-[#F97316]/60 px-5 py-2.5 text-white shadow-md whitespace-nowrap"
            >
              <span className="flex items-center justify-center w-7 h-7">
                {brand.icon}
              </span>
              <span className="mx-3.5 h-5 w-px bg-white/25" />
              <span className="text-sm sm:text-base font-bold tracking-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pastki qator (o'ngga) */}
      <div className="marquee-row flex w-full overflow-hidden">
        <div className="track-right flex shrink-0 items-center gap-4 pr-4 will-change-transform">
          {repeatedBottom.map((brand, i) => (
            <div
              key={`bot-a-${i}`}
              className="flex shrink-0 items-center rounded-2xl bg-white border border-[#0F3D2E]/15 px-5 py-2.5 text-[#111827] shadow-sm whitespace-nowrap"
            >
              <span className="flex items-center justify-center w-7 h-7">
                {brand.icon}
              </span>
              <span className="mx-3.5 h-5 w-px bg-[#0F3D2E]/20" />
              <span className="text-sm sm:text-base font-bold tracking-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

        <div
          className="track-right flex shrink-0 items-center gap-4 pr-4 will-change-transform"
          aria-hidden="true"
        >
          {repeatedBottom.map((brand, i) => (
            <div
              key={`bot-b-${i}`}
              className="flex shrink-0 items-center rounded-2xl bg-white border border-[#0F3D2E]/15 px-5 py-2.5 text-[#111827] shadow-sm whitespace-nowrap"
            >
              <span className="flex items-center justify-center w-7 h-7">
                {brand.icon}
              </span>
              <span className="mx-3.5 h-5 w-px bg-[#0F3D2E]/20" />
              <span className="text-sm sm:text-base font-bold tracking-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}