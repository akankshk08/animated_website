import Image from "next/image";
import { Camera } from "lucide-react";
import type { ResolvedImage } from "@/lib/images";

type Props = {
  image: ResolvedImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Short label shown in the placeholder, e.g. the dish name. */
  label?: string;
  /** Where the photo sits inside its frame, e.g. "50% 40%". */
  position?: string;
  /** Placeholder ground: dark (for dark chapters) or leaf. */
  tone?: "dark" | "leaf";
  /** Reveal with the curtain animation when scrolled into view. */
  curtain?: boolean;
};

const GROUNDS = {
  dark: "radial-gradient(120% 90% at 30% 85%, rgb(148 62 28 / 0.45), transparent 60%), linear-gradient(160deg, #23271f 0%, #121411 100%)",
  leaf: "radial-gradient(120% 90% at 30% 85%, rgb(148 62 28 / 0.4), transparent 60%), linear-gradient(160deg, #21463a 0%, #0f2419 100%)",
};

/**
 * Shows the configured photo when it exists in /public/images,
 * otherwise a calm, clearly-labelled placeholder (never a cartoon or fake food).
 */
export function SmartImage({ image, sizes, priority, className = "", label, position = "50% 50%", tone = "dark", curtain = false }: Props) {
  if (image.file) {
    return (
      <div data-curtain={curtain ? "" : undefined} className={`relative overflow-hidden ${className}`}>
        <Image src={image.file} alt={image.alt} fill sizes={sizes} priority={priority} quality={82} className="object-cover" style={{ objectPosition: position }} />
      </div>
    );
  }

  return (
    <div data-curtain={curtain ? "" : undefined} role="img" aria-label={`${image.alt} (photograph coming soon)`} className={`relative isolate overflow-hidden ${className}`} style={{ background: GROUNDS[tone] }}>
      <div aria-hidden="true" className="absolute inset-3 rounded-[inherit] border border-brass/25" />
      <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-coco">
        <Camera size={20} strokeWidth={1.4} aria-hidden="true" className="text-brass" />
        {label && <span className="font-serif text-2xl italic">{label}</span>}
        <span className="text-sm text-brass">Photograph coming soon</span>
      </div>
    </div>
  );
}
