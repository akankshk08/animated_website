/**
 * Scroll scenes for the public site (Phase 3 motion storyboard).
 * Every scene starts from the page's normal, fully visible state, so if this code never
 * runs (JavaScript off, error, reduced motion) all content is still there.
 * Each function is called inside a gsap.matchMedia() context, which undoes it automatically.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const all = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

/** 3 · Rising headlines: chapter titles rise line by line from behind an invisible edge. */
export function risingHeadlines() {
  for (const el of all("[data-rise]")) {
    const split = SplitText.create(el, { type: "lines", mask: "lines", aria: "auto" });
    gsap.from(split.lines, {
      yPercent: 105,
      duration: 1.1,
      ease: "power4.out",
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  }
}

/** 6 · Ink-fill sentence: once in view, the words darken one after another from a still-readable tone to full ink. */
export function inkFill() {
  for (const el of all("[data-ink]")) {
    const split = SplitText.create(el, { type: "words", aria: "auto" });
    gsap.fromTo(
      split.words,
      { color: "#8f8571" },
      { color: "#121411", duration: 0.6, ease: "power1.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 72%", once: true } }
    );
  }
}

/**
 * Chapter content enters with the chapter: the children of every [data-reveal-stagger] block
 * rise gently into place one after another, once. Lighter (shorter, smaller) on phones.
 */
export function revealGroups(light: boolean) {
  for (const group of all("[data-reveal-stagger]")) {
    const children = Array.from(group.children).filter((c): c is HTMLElement => c instanceof HTMLElement && getComputedStyle(c).display !== "none");
    // A block of plain text (e.g. one paragraph) enters as a whole.
    const items = children.length ? children : [group];
    gsap.from(items, {
      opacity: 0,
      y: light ? 14 : 28,
      duration: light ? 0.7 : 1,
      ease: "power3.out",
      stagger: light ? 0.06 : 0.09,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: group, start: "top 86%", once: true },
    });
  }
}

/** Cooking captions on phones: each frame's word and caption rise in as the frame arrives. */
export function captionReveals() {
  for (const frame of all("[data-strip-frame]")) {
    const parts = frame.querySelectorAll("figcaption > *");
    gsap.from(parts, { opacity: 0, y: 18, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: frame, start: "top 80%", once: true } });
  }
}

/** 7 · Curtain reveal: photos are uncovered from the bottom edge while settling from a slight zoom. */
export function curtainReveals() {
  for (const el of all("[data-curtain]")) {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.inOut", clearProps: "clipPath" });
    if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.8, ease: "power3.out", clearProps: "transform" }, 0);
  }
}

/** 8 · Depth layers: the big photo moves a little slower than the text, the small one a little faster. */
export function depthLayers() {
  for (const el of all("[data-depth]")) {
    const k = Number(el.dataset.depth) || 0;
    gsap.fromTo(
      el,
      { y: () => -k * window.innerHeight * 0.5 },
      { y: () => k * window.innerHeight * 0.5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } }
    );
  }
}

/**
 * Window into the next chapter: as a colour chapter arrives, it first shows as a rounded window
 * in the middle of the screen and opens out to fill it. Scrubbed with the scroll, so scrolling back
 * closes it again. `phone` starts the window larger and opens it over a shorter distance.
 */
export function chapterWindows(phone: boolean) {
  const from = phone ? "inset(0% 5% 0% 5% round 24px)" : "inset(0% 16% 0% 16% round 40px)";
  for (const el of all("[data-window]")) {
    gsap.fromTo(
      el,
      { clipPath: from },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: phone ? "top 55%" : "top 25%", scrub: true },
      }
    );
  }
}

/**
 * 5 · Frame shrink: leaving the opening screen, the photo shrinks into a rounded frame and dims,
 * the headline drifts up, and Our Story slides over it. `full` = laptops; phones only fade.
 */
export function frameShrink(full: boolean) {
  const hero = document.querySelector<HTMLElement>("#home");
  const photo = hero?.querySelector<HTMLElement>("[data-hero-photo]");
  const copy = hero?.querySelector<HTMLElement>("[data-hero-copy]");
  const veil = hero?.querySelector<HTMLElement>("[data-hero-veil]");
  if (!hero || !photo || !copy) return;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true, ...(full ? { pin: true, pinSpacing: false } : {}) },
  });
  tl.to(copy, { yPercent: -22, opacity: 0, ease: "none" }, 0);
  if (full) {
    tl.to(photo, { scale: 0.88, borderRadius: 28, ease: "none" }, 0);
    // The photo itself eases in slightly as its frame shrinks: a gentle sense of depth.
    const img = photo.querySelector("img");
    if (img) tl.fromTo(img, { scale: 1 }, { scale: 1.08, ease: "none" }, 0);
    if (veil) tl.to(veil, { opacity: 0.55, ease: "none" }, 0);
  } else {
    tl.to(photo, { opacity: 0.35, ease: "none" }, 0);
  }
}

/**
 * 10 · Film strip (laptops): the cooking chapter holds still while its photos glide sideways;
 * each photo zooms gently as it passes the centre and a brass line shows progress.
 */
export function filmStrip() {
  const section = document.querySelector<HTMLElement>("[data-strip-section]");
  const pinned = section?.querySelector<HTMLElement>("[data-strip-pin]");
  const row = section?.querySelector<HTMLElement>("[data-strip]");
  const bar = section?.querySelector<HTMLElement>("[data-strip-progress]");
  if (!section || !pinned || !row) return;
  row.classList.add("is-strip");
  const distance = () => Math.max(0, row.scrollWidth - document.documentElement.clientWidth);
  const strip = gsap.to(row, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      // The photo row holds still in the middle of the screen while it slides sideways.
      trigger: pinned,
      start: "center center",
      end: () => `+=${distance()}`,
      pin: true,
      // Hold the row with a transform rather than fixed positioning: same look, but the browser
      // doesn't count the lock/unlock as a layout shift (which would hurt the page's speed score).
      pinType: "transform",
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
    },
  });
  for (const frame of all("[data-strip-frame]", row)) {
    const img = frame.querySelector("img");
    const word = frame.querySelector("[data-strip-word]");
    if (img) {
      gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame, containerAnimation: strip, start: "left right", end: "center center", scrub: true } });
    }
    if (word) {
      gsap.fromTo(word, { x: 60 }, { x: -40, ease: "none", scrollTrigger: { trigger: frame, containerAnimation: strip, start: "left right", end: "right left", scrub: true } });
    }
  }
  return () => row.classList.remove("is-strip");
}

/** 10 · Stacked frames (phones and tablets): each cooking photo slides up over the last (pure CSS sticky). */
export function stackedFrames() {
  const row = document.querySelector<HTMLElement>("[data-strip]");
  if (!row) return;
  row.classList.add("is-stack");
  return () => row.classList.remove("is-stack");
}

/** 12 · Wordmark rise: the brand name rises from behind the footer's bottom edge. */
export function wordmarkRise() {
  const el = document.querySelector<HTMLElement>("[data-wordmark]");
  if (!el) return;
  const split = SplitText.create(el, { type: "lines", mask: "lines", aria: "auto" });
  gsap.from(split.lines, { yPercent: 100, duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
}

/** 11 · Magnetic buttons: main buttons lean gently towards the pointer. */
export function magneticButtons() {
  const cleanups: (() => void)[] = [];
  for (const el of all("[data-magnetic]")) {
    const toX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const toY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      toX((e.clientX - r.left - r.width / 2) * 0.22);
      toY((e.clientY - r.top - r.height / 2) * 0.32);
    };
    const leave = () => {
      toX(0);
      toY(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { clearProps: "transform" });
    });
  }
  return () => cleanups.forEach((fn) => fn());
}

export { ScrollTrigger };
