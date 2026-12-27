import React, { useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { translations } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsStack({ lang = "uz" }) {
  const sectionRef = useRef(null);
  const t = translations[lang]?.projects || translations.uz.projects;

  // Bir xil num yoki nom bilan takrorlanib qolgan loyihalarni filtrlab tashlaydi
  const uniqueItems = useMemo(() => {
    const seen = new Set();
    return (t.items || []).filter((item) => {
      const id = `${item.num}-${item.name}`;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }, [t.items]);

  useGsapAnimation(
    sectionRef,
    (scope) => {
      gsap.from(scope.querySelectorAll(".projects-title"), {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: scope,
          start: "top 80%",
          once: true,
        },
      });

      const cards = gsap.utils.toArray(scope.querySelectorAll(".project-card"));

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          y: -12,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    },
    [lang, uniqueItems.length]
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-[#F7F7F5] px-5 sm:px-10 lg:px-16 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="projects-title mb-16 text-center text-3xl sm:text-5xl font-black tracking-tight text-[#0F3D2E]">
          {t.title}
        </h2>

        <div className="space-y-12 sm:space-y-16">
          {uniqueItems.map((project, index) => {
            const reversed = index % 2 === 1;
            const stickyTop = 84 + index * 14;
            const subImages = [project.subImg1, project.subImg2].filter(Boolean);

            return (
              <article
                key={`${lang}-${project.num}-${index}`}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: index + 1,
                }}
                className="project-card sticky grid items-center gap-10 rounded-3xl border border-[#0F3D2E]/15 bg-[#F7F7F5] p-6 sm:p-8 lg:p-10 shadow-xl lg:grid-cols-2 lg:gap-16"
              >
                <div className={`relative ${reversed ? "lg:order-last" : ""}`}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-2xl border border-[#0F3D2E]/15 bg-white shadow-md"
                  >
                    <img
                      src={project.mainImg}
                      alt={project.name}
                      loading="eager"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </a>

                  {subImages.length > 0 && (
                    <div className="absolute -bottom-6 -right-3 hidden w-2/5 grid-cols-2 gap-3 sm:grid">
                      {subImages.map((src, j) => (
                        <img
                          key={j}
                          src={src}
                          alt={`${project.name} preview ${j + 1}`}
                          loading="eager"
                          className="relative aspect-square w-full cursor-pointer rounded-2xl border-4 border-[#F7F7F5] object-cover shadow-lg transition-all duration-300 hover:z-10 hover:scale-110 hover:shadow-xl"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="pb-4 lg:pb-0">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-[#F97316]/15 px-3 py-1 text-xs font-bold text-[#F97316]">
                      {project.num}
                    </span>
                    {project.badge && (
                      <span className="inline-block rounded-full border border-[#0F3D2E]/20 px-3 py-1 text-xs font-semibold text-[#0F3D2E]/70">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-3 text-2xl sm:text-3xl font-black tracking-tight text-[#0F3D2E]">
                    {project.name}
                  </h3>
                  <p className="mb-6 text-sm sm:text-base leading-relaxed text-[#0F3D2E]/80">
                    {project.desc}
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#0F3D2E] hover:bg-[#14532D] hover:scale-105 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300"
                  >
                    <span>{t.liveBtn}</span>
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-[#0A84FF] text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path d="M5 11L11 5" />
                        <path d="M6 5H11V10" />
                      </svg>
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}