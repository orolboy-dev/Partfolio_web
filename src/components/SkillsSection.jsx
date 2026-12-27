import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { skillsList, skillsTitle } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection({ lang = "uz" }) {
  const sectionRef = useRef(null);
  const heading = skillsTitle[lang] || skillsTitle.uz;

  useGsapAnimation(sectionRef, (scope) => {
    const rows = gsap.utils.toArray(scope.querySelectorAll(".skill-row"));
    const fills = gsap.utils.toArray(scope.querySelectorAll(".skill-bar-fill"));

    if (rows.length) {
      gsap.fromTo(
        rows,
        { y: 18, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scope,
            start: "top 86%",
            once: true,
          },
        }
      );
    }

    fills.forEach((fill, index) => {
      const targetLevel = Number(fill.dataset.level || 0);
      gsap.fromTo(
        fill,
        { scaleX: 0 },
        {
          scaleX: Math.max(0, Math.min(1, targetLevel / 100)),
          duration: 1.05,
          delay: index * 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: scope,
            start: "top 84%",
            once: true,
          },
        }
      );
    });
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full bg-[#F7F7F5] px-5 sm:px-10 lg:px-16 py-20"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-center text-[#0F3D2E] mb-12">
          {heading}
        </h2>

        <div className="space-y-4">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className="skill-row rounded-2xl bg-white border border-[#0F3D2E]/15 px-4 sm:px-6 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5"
            >
              <div className="flex items-center justify-between sm:w-48 shrink-0">
                <span className="text-sm sm:text-base font-extrabold text-[#0F3D2E]">
                  {skill.name}
                </span>
                <span className="sm:hidden text-sm font-black text-[#F97316]">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full flex-1 h-4 sm:h-5 rounded-full bg-[#0F3D2E]/15 border border-[#0F3D2E]/10 p-0.5 overflow-hidden">
                <div
                  data-level={skill.level}
                  style={{
                    width: `${skill.level}%`,
                  }}
                  className="skill-bar-fill h-full w-full rounded-full bg-linear-to-r from-[#0F3D2E] via-[#14532D] to-[#F97316] origin-left will-change-transform"
                />
              </div>

              <span className="hidden sm:block w-12 shrink-0 text-right text-sm sm:text-base font-black text-[#F97316]">
                {skill.level}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}