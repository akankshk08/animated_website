import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { images } from "@/config/brand";
import { heroContent } from "@/config/content";
import { resolveImage } from "@/lib/images";
import { Ingredient } from "@/components/ui/Ingredient";

/** Opening screen: the Chicken Sukka plate floating on charcoal with its ingredients, and the headline beside it. */
export default function Hero() {
  const photo = resolveImage(images.hero);

  return (
    <section id="home" aria-labelledby="hero-heading" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-kadai">
      {/* The plate (a cut-out) floats on the charcoal with a few of its ingredients around it.
          Laptops: plate on the right, words on the left. Phones: plate at the top, words below. */}
      <div data-hero-photo className="absolute inset-0">
        {photo.file ? (
          <div className="float-soft-slow absolute right-[-30%] top-[7%] w-[118%] sm:right-[-16%] sm:w-[88%] lg:right-[-7%] lg:top-1/2 lg:w-[min(60vw,1000px)] lg:-translate-y-1/2">
            <Image
              src={photo.file}
              alt={photo.alt}
              width={1600}
              height={1494}
              priority
              sizes="(min-width: 1024px) 60vw, 118vw"
              quality={85}
              className="h-auto w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)]"
            />
          </div>
        ) : (
          <div className="h-full w-full bg-kadai-2" />
        )}
        <Ingredient name="driedChillies" depth={-0.14} className="left-[6%] top-[13%] w-[17vw] lg:left-[33%] lg:top-[12%] lg:w-[6.5vw]" />
        <Ingredient name="curryLeaves" depth={0.1} slow className="right-[4%] top-[5%] w-[15vw] lg:right-[3%] lg:top-[9%] lg:w-[7vw]" />
        <Ingredient name="coconut" depth={0.22} className="hidden lg:block lg:bottom-[9%] lg:left-[47%] lg:w-[9vw]" />
        <Ingredient name="wholeSpices" depth={0.3} slow className="hidden lg:block lg:bottom-[3%] lg:right-[12%] lg:w-[13vw]" />
        <Ingredient name="garlic" depth={-0.06} className="hidden lg:block lg:left-[40%] lg:top-[27%] lg:w-[5.5vw]" />
        <div data-hero-veil aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-kadai opacity-0" />
        {/* Phones: the words sit over the lower part of the plate, so the bottom darkens for reading. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#121411_30%,rgb(18_20_17/0.75)_52%,rgb(18_20_17/0)_72%)] lg:hidden" />
      </div>
      <div data-hero-copy className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-12 pt-36 sm:px-8 lg:px-12 lg:pb-16">
        <h1 id="hero-heading" data-intro className="display text-[clamp(2.6rem,12.8vw,9.75rem)] leading-[0.9] tracking-[-0.035em] lg:text-[clamp(4rem,7.4vw,8.5rem)]">
          {heroContent.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p data-intro-fade className="mt-7 max-w-[30rem] text-lg leading-relaxed text-coco/85 sm:text-xl">{heroContent.intro}</p>
        <div data-intro-fade className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={heroContent.primaryCta.href} data-magnetic className="btn btn-primary">
            {heroContent.primaryCta.label}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a href={heroContent.secondaryCta.href} className="btn btn-outline">
            {heroContent.secondaryCta.label}
          </a>
        </div>
      </div>

      <div data-intro-fade className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pb-6 text-sm text-coco/65 sm:px-8 lg:px-12">
        <span>{heroContent.place}</span>
        <a href="#story" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-brass">
          Scroll
          <ArrowDown size={15} aria-hidden="true" />
          <span className="sr-only">to Our Story</span>
        </a>
      </div>
    </section>
  );
}
