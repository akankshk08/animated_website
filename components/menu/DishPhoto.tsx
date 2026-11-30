import Image from "next/image";
import { Camera } from "lucide-react";
import { isStandInDishPhoto, STAND_IN_LABEL } from "@/lib/stand-in";

type Props = {
  url: string | null;
  alt: string;
  name: string;
  sizes: string;
  soldOut?: boolean;
  priority?: boolean;
  className?: string;
  /** Reveal with the curtain animation when scrolled into view. */
  curtain?: boolean;
};

/**
 * A dish photo, or a calm placeholder while the dish has none. Bundled stand-in photos
 * carry a small "Serving suggestion" note so visitors aren't misled.
 */
export function DishPhoto({ url, alt, name, sizes, soldOut = false, priority, className = "", curtain = false }: Props) {
  if (!url) {
    return (
      <div
        role="img"
        aria-label={`${name} (photograph coming soon)`}
        className={`relative isolate overflow-hidden ${className}`}
        style={{ background: "radial-gradient(120% 90% at 30% 85%, rgb(148 62 28 / 0.4), transparent 60%), linear-gradient(160deg, #21463a 0%, #0f2419 100%)" }}
      >
        <div aria-hidden="true" className="absolute inset-3 rounded-[inherit] border border-brass/25" />
        <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <Camera size={20} strokeWidth={1.4} aria-hidden="true" className="text-brass" />
          <span className="font-serif text-2xl italic text-coco">{name}</span>
          <span className="text-sm text-brass">Photograph coming soon</span>
        </div>
      </div>
    );
  }

  return (
    <div data-curtain={curtain ? "" : undefined} className={`relative overflow-hidden ${className}`}>
      <Image src={url} alt={alt} fill sizes={sizes} priority={priority} quality={82} className={`object-cover transition-transform duration-[1200ms] ease-[var(--ease-elegant)] group-hover:scale-[1.04] ${soldOut ? "grayscale-[0.7]" : ""}`} />
      {isStandInDishPhoto(url) && (
        <span className="absolute bottom-3 right-3 rounded-full bg-kadai/80 px-3 py-1 text-[0.8125rem] text-coco">{STAND_IN_LABEL}</span>
      )}
    </div>
  );
}
