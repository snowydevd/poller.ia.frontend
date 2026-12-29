"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Scroll con inercia, con los mismos valores que el portfolio. */
export function ScrollSuave() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.07,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      autoRaf: true,
      stopInertiaOnNavigate: true,
      anchors: true, // los enlaces del menú usan el mismo movimiento
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
