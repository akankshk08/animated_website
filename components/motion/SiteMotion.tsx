"use client";

import { useEffect } from "react";

/**
 * Runs the motion storyboard on the home page (GSAP, ScrollTrigger, SplitText, Lenis).
 * The animation code is fetched after the page has appeared, so it never delays the first
 * screen; until it arrives — or if it never does — the page is complete and still.
 * Renders nothing.
 */
export default function SiteMotion() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("./runtime")
      .then(({ startMotion }) => {
        if (!cancelled) stop = startMotion();
      })
      .catch(() => document.documentElement.classList.remove("intro-pending"));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
