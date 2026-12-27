import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs `animate(scope)` inside a GSAP matchMedia block scoped to the element
 * held by `scopeRef`. When the user prefers reduced motion the animation is
 * skipped entirely, so the content simply stays visible. Everything created
 * inside is reverted on unmount.
 */
export default function useGsapAnimation(scopeRef, animate) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const mm = gsap.matchMedia();
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)" },
      (context) => {
        if (context.conditions.motion) animate(scope);
      },
      scope
    );

    return () => mm.revert();
    // Animations are set up once per mount; language switches only change text.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
