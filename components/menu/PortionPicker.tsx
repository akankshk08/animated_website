import { formatPaise, formatQuantity } from "@/lib/format";
import type { MenuCardPortion } from "@/lib/menu-types";

type Props = {
  dishId: number;
  portions: MenuCardPortion[];
  dishAvailable: boolean;
  selectedId: number | null;
  onSelect: (id: number) => void;
};

/** Radio choices for a dish's portions. Sold-out portions stay visible but can't be picked. */
export function PortionPicker({ dishId, portions, dishAvailable, selectedId, onSelect }: Props) {
  return (
    <fieldset className="mt-7">
      <legend className="text-sm text-coco/70">Choose a portion</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {portions.map((p) => {
          const disabled = !dishAvailable || !p.isAvailable;
          const active = p.id === selectedId;
          const amount = formatQuantity(p.quantity, p.unit);
          return (
            <label
              key={p.id}
              title={p.description ?? undefined}
              className={`relative flex min-h-11 flex-col justify-center rounded-[10px] border px-4 py-2 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brass ${
                disabled
                  ? "cursor-not-allowed border-coco/10 text-coco/40"
                  : active
                    ? "cursor-pointer border-brass bg-brass/15 text-coco"
                    : "cursor-pointer border-coco/25 text-coco/90 hover:border-brass/70"
              }`}
            >
              <input
                type="radio"
                name={`portion-${dishId}`}
                value={p.id}
                checked={active}
                disabled={disabled}
                onChange={() => onSelect(p.id)}
                className="sr-only"
              />
              <span className="text-[0.95rem] font-semibold leading-tight">
                {p.portionName}
                {amount && <span className="font-normal text-coco/75"> · {amount}</span>}
              </span>
              <span className="text-sm leading-tight text-coco/80">
                {disabled ? (
                  <>
                    <span className="line-through">{formatPaise(p.pricePaise)}</span> Sold out
                  </>
                ) : (
                  formatPaise(p.pricePaise)
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
