"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/links";
import { formatPaise, orderMessage } from "@/lib/format";
import { FEATURED_LABEL, type MenuCardProduct } from "@/lib/menu-types";
import { DietMark } from "./DietMark";
import { SpiceMeter } from "./SpiceMeter";
import { PortionPicker } from "./PortionPicker";
import { DishPhoto } from "./DishPhoto";

type Props = {
  item: MenuCardProduct;
  index: number;
  /** "mobile": the dish's own photo shows only below the laptop layout (the menu's pinned frame shows it there). */
  photo?: "mobile" | "always";
  /** The dish currently in focus in the menu (others are quieter on laptops). */
  active?: boolean;
};

/** One dish: names (English and Kannada), description, veg mark, spice, portions, price and WhatsApp ordering. */
export default function DishEntry({ item, index, photo = "mobile", active = true }: Props) {
  const headingId = `dish-${item.slug}`;

  // Customers can only pick portions that are in stock (and only if the dish itself is available).
  const portions = item.variants;
  const orderable = item.isAvailable ? portions.filter((p) => p.isAvailable) : [];
  const [selectedId, setSelectedId] = useState<number | null>(orderable[0]?.id ?? null);
  const selected = orderable.find((p) => p.id === selectedId) ?? null;
  const soldOut = !item.isAvailable || (portions.length > 0 && orderable.length === 0);

  const priceText = selected ? formatPaise(selected.pricePaise) : soldOut ? "Sold Out" : "Price coming soon";
  const message = selected
    ? orderMessage(item.name, selected)
    : `Hello! I would like to know more about the ${item.name} and today's availability.`;

  return (
    <article
      aria-labelledby={headingId}
      data-dish-index={index}
      data-reveal-stagger
      className={`group transition-opacity duration-500 ${photo === "mobile" ? "lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center lg:py-10" : ""} ${active ? "opacity-100" : "lg:opacity-70"}`}
    >
      <DishPhoto
        url={item.imageUrl}
        alt={item.imageAlt || item.name}
        name={item.name}
        soldOut={soldOut}
        sizes={photo === "mobile" ? "(min-width: 1024px) 1px, (min-width: 640px) 80vw, 100vw" : "(min-width: 1024px) 26rem, 100vw"}
        curtain={photo === "mobile"}
        className={`mb-7 aspect-[4/5] w-full rounded-[8px] sm:aspect-[5/4] ${photo === "mobile" ? "lg:hidden" : ""}`}
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {item.category && <p className="text-[0.95rem] text-brass">{item.category.name}</p>}
        {item.isFeatured && (
          <span className="label rounded-full border border-brass/80 px-3 py-1.5 text-[0.75rem] text-brass">{FEATURED_LABEL}</span>
        )}
        {soldOut && (
          <span className="label rounded-full bg-coco px-3 py-1.5 text-[0.75rem] text-kadai">Currently Unavailable</span>
        )}
      </div>

      {item.nameKannada && (
        <p lang="kn" className="mt-4 text-[1.2rem] font-medium text-coco/85">
          {item.nameKannada}
        </p>
      )}
      <h3 id={headingId} className={`display text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1] ${item.nameKannada ? "mt-1" : "mt-4"}`}>
        {/* A thin chilli-red underline draws in under the name on hover. */}
        <span className="bg-[linear-gradient(var(--color-chilli-bright),var(--color-chilli-bright))] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[var(--ease-elegant)] group-hover:bg-[length:100%_2px]">
          {item.name}
        </span>
      </h3>
      {item.subtitle && <p className="mt-2 font-serif text-xl italic text-coco/80">{item.subtitle}</p>}

      <p className="mt-5 max-w-[34rem] text-[1.075rem] leading-relaxed text-coco/85">{item.shortDescription}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <DietMark veg={item.isVeg} />
        <SpiceMeter level={item.spiceLevel} />
      </div>

      {portions.length > 0 && (
        <PortionPicker dishId={item.id} portions={portions} dishAvailable={item.isAvailable} selectedId={selected?.id ?? null} onSelect={setSelectedId} />
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-brass/35 pt-5">
        <div>
          <p className="text-sm text-coco/70">{selected ? selected.portionName : "Price"}</p>
          <p className="font-serif text-2xl italic text-brass" aria-live="polite">
            {priceText}
          </p>
        </div>
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          Ask on WhatsApp
          <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">
            about {item.name}
            {selected ? `, ${selected.portionName}` : ""} (opens WhatsApp)
          </span>
        </a>
      </div>
    </article>
  );
}
