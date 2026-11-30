const LABELS = ["Not spicy", "Mild", "Medium", "Hot"];

function Chilli({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true" className={filled ? "text-chilli-bright" : "text-coco/25"}>
      <path d="M2.6 13.4c5.2 1.2 10.3-2.9 10.4-8.6 0-1.1-1.1-1.6-1.8-.8C9.6 5.9 6.6 8.3 2.9 9.6c-1.6.6-1.8 3.4-.3 3.8z" fill="currentColor" />
      <path d="M12.2 3.6c.1-1.1.9-1.9 2-2.1" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** Spice level 0–3 as chillies, with the level written out for screen readers and tooltips. */
export function SpiceMeter({ level }: { level: number }) {
  const n = Math.max(0, Math.min(3, Math.round(level)));
  if (n === 0) return null;
  return (
    <span className="inline-flex items-center gap-2 text-sm text-coco/85" title={`Spice: ${LABELS[n]}`}>
      <span className="flex gap-0.5">
        {[1, 2, 3].map((i) => (
          <Chilli key={i} filled={i <= n} />
        ))}
      </span>
      {LABELS[n]}
    </span>
  );
}
