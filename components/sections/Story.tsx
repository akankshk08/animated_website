import { storyContent } from "@/config/content";
import { resolveImage } from "@/lib/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { Ingredient } from "@/components/ui/Ingredient";

/** Our Story: a large opening sentence, then an editorial spread: two photos and two ingredients moving at different speeds. */
export default function Story() {
  const main = resolveImage(storyContent.photos.main);
  const small = resolveImage(storyContent.photos.small);

  return (
    <section id="story" aria-labelledby="story-heading" data-window className="on-ivory relative z-10 bg-coco text-kadai">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <p data-ink className="display max-w-[24ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.06]">
          {storyContent.statement}
        </p>

        <div className="mt-20 grid gap-20 lg:mt-32 lg:grid-cols-12 lg:gap-10">
          <div className="relative pb-[14%] lg:col-span-6 lg:pb-[10%]">
            <div data-depth="-0.08" className="w-[84%] sm:w-[76%]">
            <SmartImage
              image={main}
              sizes="(min-width: 1024px) 36vw, 80vw"
              position="50% 45%"
              className="aspect-[4/5] w-full rounded-[6px]"
              curtain
            />
            </div>
            <div data-depth="0.1" className="absolute bottom-0 right-0 w-[46%] rounded-[8px] bg-coco p-[10px]">
              <SmartImage image={small} sizes="(min-width: 1024px) 18vw, 44vw" className="aspect-square w-full rounded-[6px]" curtain />
            </div>
            {/* Third, fastest layer: ingredient cut-outs from the dishes, floating past the photos. */}
            <Ingredient name="coconut" depth={0.24} className="bottom-[30%] left-[-4%] z-10 w-[24%] lg:left-[-6%] lg:w-[20%]" />
            <Ingredient name="curryLeaves" depth={0.32} slow className="right-[4%] top-[-4%] hidden w-[16%] sm:block" />
          </div>

          <div data-reveal-stagger className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <h2 id="story-heading" data-rise className="display text-[clamp(2.5rem,5vw,4.5rem)] lg:text-[clamp(2.6rem,4.1vw,4.5rem)]">
              {storyContent.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            {storyContent.paragraphs.map((p) => (
              <p key={p} className="mt-6 max-w-[36rem] text-lg leading-relaxed text-kadai/85">
                {p}
              </p>
            ))}
            <blockquote className="mt-10 border-l-2 border-brass pl-6 font-serif text-[1.6rem] italic leading-snug text-kadai">
              <p>{storyContent.quote}</p>
            </blockquote>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-kadai/15 pt-7">
              {storyContent.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm text-smoke">{f.label}</dt>
                  <dd className="mt-1 font-serif text-[clamp(1.15rem,2vw,1.5rem)] font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
