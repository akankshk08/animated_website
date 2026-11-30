import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { images } from "@/config/brand";
import { heroContent } from "@/config/content";
import { resolveImage } from "@/lib/images";

/** Opening screen: the dish, full height, with the headline in the photo's dark side. */
export default function Hero() {
  const photo = resolveImage(images.hero);

  return (
    <section id="home" aria-labelledby="hero-heading" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-kadai">
      {/* Photo: right two-thirds on laptops (the left stays dark for the words), full screen on phones. */}
      <div data-hero-photo className="absolute inset-0 overflow-hidden lg:left-[34%]">
        {photo.file ? (
          <Image src={photo.file} alt={photo.alt} fill priority sizes="(min-width: 1024px) 66vw, 100vw" quality={85} className="object-cover object-[50%_42%]" />
        ) : (
          <div className="h-full w-full bg-kadai-2" />
        )}
        <div data-hero-veil aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-kadai opacity-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#121411_6%,rgb(18_20_17/0.72)_40%,rgb(18_20_17/0.15)_72%)] lg:bg-[linear-gradient(90deg,#121411_0%,rgb(18_20_17/0.62)_26%,rgb(18_20_17/0)_58%),linear-gradient(0deg,rgb(18_20_17/0.8),rgb(18_20_17/0)_45%)]" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-kadai/80 to-transparent" />

      <div data-hero-copy className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-12 pt-36 sm:px-8 lg:px-12 lg:pb-16">
        <h1 id="hero-heading" data-intro className="display text-[clamp(2.6rem,12.8vw,9.75rem)] leading-[0.9] tracking-[-0.035em]">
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
