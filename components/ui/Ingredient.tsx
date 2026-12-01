import Image from "next/image";
import { ingredients, type IngredientName } from "@/config/brand";

type Props = {
  name: IngredientName;
  /** Position and size of the floating piece (Tailwind classes, e.g. "left-[4%] top-[10%] w-[8vw]"). */
  className?: string;
  /** Scroll speed on laptops (see depthLayers): negative drifts up, positive down. */
  depth?: number;
  sizes?: string;
  slow?: boolean;
  priority?: boolean;
};

/** A decorative ingredient cut-out that floats beside the food. Hidden from screen readers. */
export function Ingredient({ name, className = "", depth, sizes = "12vw", slow, priority }: Props) {
  const ing = ingredients[name];
  return (
    <div aria-hidden="true" data-float data-depth={depth} className={`pointer-events-none absolute ${className}`}>
      <Image
        src={ing.src}
        alt=""
        width={ing.width}
        height={ing.height}
        sizes={sizes}
        priority={priority}
        className={`h-auto w-full drop-shadow-[0_18px_20px_rgb(0_0_0/0.5)] ${slow ? "float-soft-slow" : "float-soft"}`}
      />
    </div>
  );
}
