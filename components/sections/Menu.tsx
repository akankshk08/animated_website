import { menuContent } from "@/config/content";
import type { MenuCardProduct } from "@/lib/menu-types";
import { whatsappLink } from "@/lib/links";
import MenuShowcase from "@/components/menu/MenuShowcase";
import { TileLine } from "@/components/ui/TileLine";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** The menu chapter. Dishes come from the admin dashboard; `null` means the database could not be reached. */
export default function Menu({ items }: { items: MenuCardProduct[] | null }) {
  const hasDishes = !!items && items.length > 0;
  const hasPrices = !!items?.some((item) => item.variants.length > 0);

  return (
    // The ivory behind the menu shows around it while it opens out of a window (laptops, motion on).
    <div className="bg-coco">
    <section id="menu" aria-labelledby="menu-heading" data-window className="relative bg-leaf">
      <TileLine className="text-brass/45" />
      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:px-12">
        <header className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16 xl:gap-24">
          <h2 id="menu-heading" data-rise className="display text-[clamp(3rem,7vw,6.5rem)]">
            {menuContent.heading}
          </h2>
          <div data-reveal-stagger className="lg:pb-2">
            <p className="max-w-[32rem] text-lg leading-relaxed text-coco/85">{menuContent.intro}</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-7">
              <WhatsAppIcon size={17} />
              {menuContent.ctaLabel}
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>
        </header>

        {items && items.length > 0 ? (
          <div className="mt-16 lg:mt-20">
            <MenuShowcase items={items} />
            {!hasPrices && (
              <p className="mt-16 border-t border-brass/30 pt-8 text-center text-ash lg:mt-10">{menuContent.pricesNote}</p>
            )}
          </div>
        ) : (
          <div className="mt-16 rounded-[10px] border border-brass/30 p-10 text-center">
            <p className="font-serif text-3xl">{menuContent.empty.title}</p>
            <p className="mt-3 text-coco/80">{menuContent.empty.text}</p>
          </div>
        )}
      </div>
    </section>
    </div>
  );
}
