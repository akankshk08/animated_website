"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuCardProduct } from "@/lib/menu-types";
import DishEntry from "./DishEntry";
import { DishPhoto } from "./DishPhoto";

/**
 * The menu. On laptops a large photo frame stays pinned on the left while the dishes scroll by
 * on the right; the frame shows whichever dish is in the middle of the screen (or hovered).
 * On phones and tablets each dish simply shows its own photo. Works for any number of dishes.
 */
export default function MenuShowcase({ items }: { items: MenuCardProduct[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const entries = listRef.current?.querySelectorAll<HTMLElement>("[data-dish-index]");
    if (!entries?.length) return;
    const observer = new IntersectionObserver(
      (seen) => {
        for (const entry of seen) {
          if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-dish-index")));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    entries.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  const pick = (i: number) => () => setActive(i);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
      {/* Pinned frame (laptops). Decorative duplicate of each dish's own photo, so hidden from screen readers. */}
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-24 h-[min(80svh,780px)]">
          <div className="relative h-full overflow-hidden rounded-[10px] bg-leaf-deep">
            {items.map((item, i) => (
              <div key={item.id} className={`absolute inset-0 ${i === active ? "opacity-100" : "opacity-0"}`}>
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
            <div className="pointer-events-none absolute inset-3 z-10 rounded-[4px] border border-brass/50" />
            <p className="absolute left-6 top-6 z-10 rounded-full bg-leaf-deep/80 px-3 py-1 text-sm text-coco">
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
