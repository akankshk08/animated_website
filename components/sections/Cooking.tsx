import { cookingContent } from "@/config/content";
import { resolveImage } from "@/lib/images";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * The Cooking Experience: close-up frames of the coastal kitchen.
 * A row of four on laptops; a swipeable strip on phones.
 */
export default function Cooking() {
  return (
    <section id="cooking" data-strip-section aria-labelledby="cooking-heading" className="relative overflow-hidden bg-kadai py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="cooking-heading" data-rise className="display text-[clamp(2.75rem,6vw,5.5rem)]">
            {cookingContent.heading}
          </h2>
          <p data-reveal-stagger className="max-w-[30rem] text-lg leading-relaxed text-ash lg:pb-2">{cookingContent.intro}</p>
        </header>
      </div>

      <div data-strip-pin>
      <ul data-strip className="snap-row mx-auto mt-14 flex max-w-[1400px] gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:mt-20 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-12 lg:pb-0">
        {cookingContent.frames.map((frame) => (
          <li key={frame.word} data-strip-frame className="w-[78vw] max-w-[22rem] shrink-0 lg:w-auto lg:max-w-none">
            <figure className="relative">
              <SmartImage image={resolveImage(frame.image)} sizes="(min-width: 1024px) 24vw, 78vw" className="aspect-[2/3] w-full rounded-[6px]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[6px] bg-gradient-to-t from-kadai/85 via-kadai/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span data-strip-word className="display block text-[clamp(2.6rem,4.4vw,4rem)] leading-[0.9]">{frame.word}</span>
                <span className="mt-2 block text-[0.95rem] text-coco/85">{frame.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {/* Progress line for the film strip (laptops with motion only; see lib/motion/scenes.ts). */}
      <div aria-hidden="true" className="strip-progress mx-auto mt-10 hidden h-[2px] w-[min(1304px,calc(100%-6rem))] bg-coco/15">
        <div data-strip-progress className="h-full origin-left scale-x-0 bg-brass" />
      </div>
      </div>
    </section>
  );
}
