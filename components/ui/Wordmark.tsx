import { brand } from "@/config/brand";

/** The brand name set in Fraunces. Change the name in config/brand.ts. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`whitespace-nowrap font-serif font-semibold tracking-[-0.01em] [font-variation-settings:'SOFT'_50] ${className}`}>
      {brand.wordmark}
    </span>
  );
}
