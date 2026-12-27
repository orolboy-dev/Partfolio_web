import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import useGsapAnimation from "../hooks/useGsapAnimation";
import { marqueeImages } from "../data/portfolioData";

const ORBIT_COUNT = 6;
const STEP_DEG = 360 / ORBIT_COUNT;
const OMEGA = 8.5;

export default function OrbitalShowcase() {
  const stageRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [scaleK, setScaleK] = useState(1);

  const angleRef = useRef(0);
  const targetRef = useRef(0);
  const velocityRef = useRef(0);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velDegPerSec: 0,
  });

  const items = Array.from({ length: ORBIT_COUNT }, (_, idx) => ({
    id: idx,
    img: marqueeImages[idx % marqueeImages.length],
    label: `Project 0${idx + 1}`,
  }));

  // Intro: the whole orbit swings in and settles once the section is in view.
  useGsapAnimation(stageRef, (scope) => {
    gsap.from(scope.querySelector(".orbit-wrap"), {
      scale: 0.5,
      rotation: -120,
      autoAlpha: 0,
      duration: 1.6,
      ease: "back.out(1.2)",
      scrollTrigger: { trigger: scope, start: "top 75%", once: true },
    });
  });

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const base = Math.min(w / 1440, h / 900);
      const mobileFactor = w < 640 ? 0.72 : w < 1024 ? 0.88 : 1;
      setScaleK(Math.max(0.55, Math.min(1.25, base * 1.15 * mobileFactor)));
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.064, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      if (reducedMotion) {
        angleRef.current = targetRef.current;
        velocityRef.current = 0;
      } else if (!dragRef.current.active) {
        let remaining = dt;
        const maxStep = 0.004;

        while (remaining > 0) {
          const step = Math.min(maxStep, remaining);
          const diff = targetRef.current - angleRef.current;
          const accel =
            OMEGA * OMEGA * diff - 2 * OMEGA * velocityRef.current;
          velocityRef.current += accel * step;
          angleRef.current += velocityRef.current * step;
          remaining -= step;
        }

        if (
          Math.abs(targetRef.current - angleRef.current) < 0.0005 &&
          Math.abs(velocityRef.current) < 0.01
        ) {
          angleRef.current = targetRef.current;
          velocityRef.current = 0;
        }
      }

      setAngle(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e) => {
      e.preventDefault();
      const multiplier =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = (e.deltaY + e.deltaX) * multiplier;
      targetRef.current += delta * (STEP_DEG / 260);
    };

    const onKeyDown = (e) => {
      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        targetRef.current += STEP_DEG;
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        targetRef.current -= STEP_DEG;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      velDegPerSec: 0,
    };
    targetRef.current = angleRef.current;
    velocityRef.current = 0;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragRef.current.active) return;
      const now = performance.now();
      const dtSec = Math.max(0.008, (now - dragRef.current.lastTime) / 1000);
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      const deltaPx = Math.abs(dx) > Math.abs(dy) ? dx : -dy;
      const deltaDeg = deltaPx * (STEP_DEG / 140);

      angleRef.current += deltaDeg;
      targetRef.current = angleRef.current;

      const instantVel = deltaDeg / dtSec;
      dragRef.current.velDegPerSec =
        0.7 * instantVel + 0.3 * dragRef.current.velDegPerSec;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.lastTime = now;
      setAngle(angleRef.current);
    };

    const handlePointerUp = () => {
      if (!dragRef.current.active) return;
      const elapsedMs = performance.now() - dragRef.current.lastTime;
      dragRef.current.active = false;

      if (elapsedMs < 90 && Math.abs(dragRef.current.velDegPerSec) > 1) {
        velocityRef.current = dragRef.current.velDegPerSec;
        targetRef.current =
          angleRef.current + (velocityRef.current * 2) / OMEGA;
      } else {
        velocityRef.current = 0;
        targetRef.current = angleRef.current;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  const radius = 175 * scaleK;
  const cardSize = 84 * scaleK;
  const hubSize = 96 * scaleK;

  return (
    <section
      ref={stageRef}
      onPointerDown={handlePointerDown}
      tabIndex={0}
      aria-label="DEV 2026 Orbital Showcase"
      className="relative w-full min-h-[75vh] bg-[#F7F7F5] overflow-hidden select-none touch-none flex items-center justify-center outline-none cursor-grab active:cursor-grabbing"
    >
      <div
        className="orbit-wrap relative flex items-center justify-center"
        style={{
          width: `${radius * 2 + cardSize * 1.6}px`,
          height: `${radius * 2 + cardSize * 1.6}px`,
        }}
      >
        <div
          style={{
            width: `${hubSize}px`,
            height: `${hubSize}px`,
          }}
          className="relative z-10 rounded-full bg-[#0F3D2E] border-[3px] border-[#F97316] flex flex-col items-center justify-center text-white select-none pointer-events-none"
        >
          <span
            style={{ fontSize: `${11 * scaleK}px` }}
            className="font-semibold tracking-[0.22em] uppercase text-white/85 leading-none mb-1"
          >
            DEV
          </span>
          <span
            style={{ fontSize: `${18 * scaleK}px` }}
            className="font-bold tracking-tight text-white leading-none"
          >
            2026
          </span>
        </div>

        {items.map((item, idx) => {
          const deg = -90 + idx * STEP_DEG + angle;
          const rad = (deg * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          const cardTilt = angle * 0.25 + idx * 14 - 35;

          return (
            <div
              key={item.id}
              style={{
                width: `${cardSize}px`,
                height: `${cardSize}px`,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${cardTilt}deg)`,
                borderRadius: `${16 * scaleK}px`,
              }}
              className="absolute overflow-hidden bg-white/80 border border-[#0F3D2E]/10 transition-transform duration-75 will-change-transform"
            >
              <img
                src={item.img}
                alt={item.label}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}