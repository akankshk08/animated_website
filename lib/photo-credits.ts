import "server-only";
import { images, standInDishPhotos, type PhotoCredit, type SiteImage } from "@/config/brand";
import type { MenuCardProduct } from "@/lib/menu-types";
import { resolveImage } from "@/lib/images";

const SITE_PHOTO_LABELS: Record<string, string> = {
  hero: "Opening photo",
  storyMain: "Story photo",
  storySmall: "Small story photo",
  cookingSpice: "Spice photo",
  cookingMasala: "Masala photo",
  cookingTava: "Tava photo",
  cookingLace: "Lace photo",
};

export type CreditLine = { label: string; credit: PhotoCredit };

/** Every freely-licensed photo actually shown on the page, for the footer's credit line. */
export function photoCreditsInUse(menu: MenuCardProduct[] | null): CreditLine[] {
  const lines: CreditLine[] = [];
  const seen = new Set<string>();
  const add = (label: string, credit: PhotoCredit | undefined) => {
    if (!credit || seen.has(credit.url)) return;
    seen.add(credit.url);
    lines.push({ label, credit });
  };
  for (const [key, image] of Object.entries(images) as [string, SiteImage][]) {
    if (image.credit && resolveImage(image).file) add(SITE_PHOTO_LABELS[key] ?? "Photo", image.credit);
  }
  for (const dish of menu ?? []) {
    if (dish.imageUrl) add(`${dish.name} photo`, standInDishPhotos.credits[dish.imageUrl]);
  }
  return lines;
}
