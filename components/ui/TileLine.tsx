/**
 * The site's one ornament: a fine row of arches, after the rhythm of Mangalore-tile roofs.
 * Coloured with the text colour (set it with a text-* class).
 */
export function TileLine({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`tile-line h-[14px] w-full ${className}`} />;
}
