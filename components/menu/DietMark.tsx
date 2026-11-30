/** Indian food-labelling mark on an ivory chip: green square and dot for veg, brown square and triangle for non-veg. */
export function DietMark({ veg }: { veg: boolean }) {
  const label = veg ? "Vegetarian" : "Non-vegetarian";
  return (
    <span className="inline-flex items-center gap-2 text-sm text-coco/85">
      <span
        title={label}
        className={`inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border-[1.5px] bg-coco ${veg ? "border-[#2f7d3e]" : "border-[#7a3e22]"}`}
      >
        {veg ? (
          <span className="h-2 w-2 rounded-full bg-[#2f7d3e]" />
        ) : (
          <span className="h-0 w-0 border-x-[5px] border-b-[8px] border-x-transparent border-b-[#7a3e22]" />
        )}
      </span>
      {label}
    </span>
  );
}
