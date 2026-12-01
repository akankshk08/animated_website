"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { dishIngredients, ingredients } from "@/config/brand";
import type { MenuCardProduct } from "@/lib/menu-types";
import DishEntry from "./DishEntry";
import { DishPhoto } from "./DishPhoto";

/** Where a dish's ingredients float in the pinned frame: first one top right, second bottom left. */
const ACCENT_SPOTS = ["right-[5%] top-[5%] w-[26%] rotate-[6deg]", "bottom-[5%] left-[5%] w-[22%] -rotate-[5deg]"];

/**
 * The menu. On laptops a large photo frame stays pinned on the left while the dishes scroll by
 * on the right; the frame shows whichever dish is in the middle of the screen (or hovered).
 * On phones and tablets each dish simply shows its own photo. Works for any number of dishes.
 */
export default function MenuShowcase({ items }: { items: MenuCardProduct[] }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const activeRef = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);

  /** Bring dish i into the frame: its photo wipes up over the one before it. */
  const show = (i: number) => {
    if (i === activeRef.current) return;
    setPrevious(activeRef.current);
    activeRef.current = i;
    setActive(i);
  };

  useEffect(() => {
    const entries = listRef.current?.querySelectorAll<HTMLElement>("[data-dish-index]");
    if (!entries?.length) return;
    const observer = new IntersectionObserver(
      (seen) => {
        for (const entry of seen) {
          if (entry.isIntersecting) show(Number(entry.target.getAttribute("data-dish-index")));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    entries.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const pick = (i: number) => () => show(i);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
      {/* Pinned frame (laptops). Decorative duplicate of each dish's own photo, so hidden from screen readers. */}
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-24 h-[min(80svh,780px)]">
          <div className="relative h-full overflow-hidden rounded-[10px] bg-leaf-deep">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-[clip-path] duration-[950ms] ease-[var(--ease-curtain)] motion-reduce:transition-none [&_img]:transition-transform [&_img]:duration-[1500ms] ${
                  i === active
                    ? "z-20 [clip-path:inset(0_0_0_0)] [&_img]:scale-100"
                    : i === previous
                      ? "z-10 [clip-path:inset(0_0_0_0)]"
                      : "z-0 [clip-path:inset(100%_0_0_0)] [&_img]:scale-[1.1]"
                }`}
              >
                <DishPhoto
                  url={item.imageUrl}
                  alt=""
                  name={item.name}
                  soldOut={!item.isAvailable}
                  sizes="(min-width: 1024px) 46vw, 0px"
                  className="h-full w-full"
                />
              </div>
            ))}
            {/* Each dish brings one or two of its own ingredients with it (config/brand.ts → dishIngredients). */}
            {items.map((item, i) =>
              (dishIngredients[item.slug] ?? []).slice(0, 2).map((name, q) => {
                const ing = ingredients[name];
                const place = i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-12 opacity-0" : "translate-y-12 opacity-0";
                return (
                  <div
                    key={`${item.id}-${name}`}
                    className={`pointer-events-none absolute z-30 transition-[opacity,translate] duration-700 ease-[var(--ease-elegant)] motion-reduce:transition-none ${ACCENT_SPOTS[q]} ${place}`}
                    style={{ transitionDelay: i === active ? `${300 + q * 140}ms` : "0ms" }}
                  >
                    <Image
                      src={ing.src}
                      alt=""
                      width={ing.width}
                      height={ing.height}
                      sizes="12vw"
                      className={`h-auto w-full drop-shadow-[0_16px_18px_rgb(0_0_0/0.55)] ${q ? "float-soft-slow" : "float-soft"}`}
                    />
                  </div>
                );
              })
            )}
            <div className="pointer-events-none absolute inset-3 z-30 rounded-[4px] border border-brass/50" />
            <p className="absolute left-6 top-6 z-30 rounded-full bg-leaf-deep/80 px-3 py-1 text-sm text-coco">
              {active + 1} / {items.length}
            </p>
          </div>
        </div>
      </div>

      <div ref={listRef} className="flex flex-col gap-20 lg:gap-0">
        {items.map((item, i) => (
          <div key={item.id} onPointerEnter={pick(i)} onFocusCapture={pick(i)}>
            <DishEntry item={item} index={i} active={i === active} />
          </div>
        ))}
      </div>
    </div>
  );
}
