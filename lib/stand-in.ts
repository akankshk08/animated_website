import { standInDishPhotos } from "@/config/brand";

/**
 * Bundled dish photos (under /images/) are stand-ins, not photos of the owner's own food,
 * so the menu labels them "Serving suggestion". Photos uploaded in /admin (/media/… or
 * Vercel Blob) are the owner's own and never get the label.
 */
export function isStandInDishPhoto(url: string | null | undefined): boolean {
  return !!url && url.startsWith("/images/");
}

export const STAND_IN_LABEL = standInDishPhotos.label;
