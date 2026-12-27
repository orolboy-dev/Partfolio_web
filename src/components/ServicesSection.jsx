import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { translations } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection({ lang }) {
  const sectionRef = useRef(null);
  const t = translations[lang].services;

  useGsapAnimation(sectionRef, (scope) => {
    const cards = scope.querySelectorAll(".service-card");
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 24, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          once: true,
        },
      }
    );
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full bg-[#F7F7F5] px-6 sm:px-10 lg:px-16 py-24"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0F3D2E] mb-12 text-center">
          {t.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((service) => (
            <div
              key={service.num}
              className="service-card rounded-3xl bg-white border border-[#0F3D2E]/15 p-6 shadow-sm hover:border-[#F97316]/60 transition-colors"
            >
              <span className="inline-block rounded-full bg-[#F97316]/15 text-[#F97316] px-3 py-1 text-xs font-bold mb-4">
                {service.num}
              </span>
              <h3 className="text-lg font-bold text-[#0F3D2E] mb-2">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#0F3D2E]/80">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}