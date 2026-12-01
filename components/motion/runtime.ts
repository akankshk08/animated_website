/**
 * Motion runtime for the public site, loaded after the page appears (see SiteMotion.tsx)
 * so the first screen is never slowed down by animation code.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import {
  curtainReveals,
  depthLayers,
  filmStrip,
  frameShrink,
  chapterWindows,
  inkFill,
  captionReveals,
  revealGroups,
  magneticButtons,
  risingHeadlines,
  stackedFrames,
  wordmarkRise,
} from "@/lib/motion/scenes";

const INTRO_KEY = "yck-intro-seen";

/**
 * 2 · Opening scene: the photo opens from a thin slit while easing back from a slight zoom,
 * then the headline rises line by line and the rest fades in. Plays once per visit; any
 * scroll, tap or key finishes it at once. The early "intro-pending" class (set in the layout)
 * keeps these parts hidden until this runs, with a safety timeout there if it never does.
 */
function openingScene(shorter: boolean) {
  const root = document.documentElement;
  if (!root.classList.contains("intro-pending")) return;
  const photo = document.querySelector<HTMLElement>("[data-hero-photo]");
  const img = photo?.querySelector("img");
  const heading = document.querySelector<HTMLElement>("#hero-heading");
  const fades = Array.from(document.querySelectorAll<HTMLElement>("[data-intro-fade]"));
  const header = document.querySelector<HTMLElement>("[data-intro-header]");
  const finish = () => {
    root.classList.remove("intro-pending");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: the intro may simply play again */
    }
  };
  if (!photo || !heading) return finish();

  const split = SplitText.create(heading, { type: "lines", mask: "lines", aria: "auto" });
  const tl = gsap.timeline({ onComplete: () => gsap.set(photo, { clearProps: "clipPath" }) });
  tl.fromTo(photo, { clipPath: "inset(47% 0% 47% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }, 0.15)
    .from(split.lines, { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.13 }, 0.95)
    .fromTo(fades, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.14 }, 1.45);
  if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2.7, ease: "power3.out", clearProps: "transform" }, 0.15);
  // The floating ingredients arrive one by one once the plate is in view.
  const floaters = Array.from(photo.querySelectorAll<HTMLElement>("[data-float]"));
  if (floaters.length) tl.fromTo(floaters, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)", stagger: 0.09 }, 0.9);
  if (header) tl.fromTo(header, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" }, 1.6);
  if (shorter) tl.timeScale(1.4);
  // Starting states are now set by GSAP, so the CSS hiding can go.
  finish();

  const skip = () => tl.progress(1);
  const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  events.forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
  return () => {
    events.forEach((ev) => window.removeEventListener(ev, skip));
    tl.progress(1).kill();
    split.revert();
  };
}

/** Starts every animation of the storyboard. Returns a function that undoes all of it. */
export function startMotion(): () => void {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    let cancelled = false;
    let cleanup = () => {};

    const start = () => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      let lenis: Lenis | null = null;

      // 1 · Smooth glide, only for mouse and trackpad (phones keep their own scrolling).
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.1 });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        return () => {
          gsap.ticker.remove(tick);
          lenis?.destroy();
          lenis = null;
        };
      });

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          laptop: "(min-width: 1024px)",
          phone: "(max-width: 767px)",
        },
        (ctx) => {
          const { motion, laptop, phone } = ctx.conditions as { motion: boolean; laptop: boolean; phone: boolean };
          if (!motion) return;
          const undo: (() => void)[] = [];
          const add = (fn?: void | (() => void)) => fn && undo.push(fn);
          add(openingScene(phone));
          risingHeadlines();
          inkFill();
          revealGroups(phone);
          curtainReveals();
          frameShrink(laptop);
          chapterWindows(phone);
          wordmarkRise();
          if (laptop) {
            depthLayers();
            add(filmStrip());
            add(magneticButtons());
          } else {
            add(stackedFrames());
            captionReveals();
          }
          return () => undo.forEach((fn) => fn());
        }
      );

      // Reduced motion, or anything above skipped: never leave the opening hidden.
      document.documentElement.classList.remove("intro-pending");
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      cleanup = () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    };

    // Split text only once the fonts are in, so lines break where they really will.
    if (document.fonts?.status === "loaded") start();
    else document.fonts?.ready.then(start).catch(start) ?? start();

    return () => {
      cancelled = true;
      cleanup();
    };
}
