import Link from "next/link";
import { ArrowUp, MapPin } from "lucide-react";
import { brand, contact, location, navLinks } from "@/config/brand";
import type { MenuCardProduct } from "@/lib/menu-types";
import { whatsappLink } from "@/lib/links";
import { photoCreditsInUse } from "@/lib/photo-credits";
import { Wordmark } from "@/components/ui/Wordmark";
import { TileLine } from "@/components/ui/TileLine";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

const linkClass = "text-coco/75 transition-colors duration-300 hover:text-brass";
/** Footer links are at least 44px tall on touch screens, so they are easy to tap. */
const tapClass = "inline-flex min-h-11 items-center lg:min-h-0";

/** Footer: links, menu, contact, photo credits, and the brand name set very large. */
export default function SiteFooter({ menu }: { menu: MenuCardProduct[] | null }) {
  const year = new Date().getFullYear();
  const credits = photoCreditsInUse(menu);

  return (
    <footer className="relative overflow-hidden bg-leaf-deep text-coco">
      <TileLine className="text-brass/45" />
      <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 lg:px-12">
        <div data-reveal-stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label={`${brand.name} — back to top`} className="text-coco">
              <Wordmark className="text-2xl" />
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-ash">{brand.description}</p>
            <div className="mt-7 flex gap-3">
              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 text-brass transition-colors hover:bg-brass hover:text-kadai"
                >
                  <InstagramIcon size={18} />
                </a>
              )}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp (opens WhatsApp)"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 text-brass transition-colors hover:bg-brass hover:text-kadai"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-sm text-brass">Explore</h2>
            <ul className="mt-4 space-y-1 lg:mt-5 lg:space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={`${tapClass} ${linkClass}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm text-brass">Menu</h2>
            <ul className="mt-4 space-y-1 lg:mt-5 lg:space-y-3">
              {(menu ?? []).map((m) => (
                <li key={m.id}>
                  <a href="#menu" className={`${tapClass} ${linkClass}`}>
                    {m.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm text-brass">Visit &amp; order</h2>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-coco/75">
                <MapPin size={16} className="mt-1 shrink-0 text-brass" aria-hidden="true" />
                <span>
                  {location.spotName ? `${location.spotName}, ` : ""}
                  {location.city}, {location.region}
                </span>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center gap-3 lg:min-h-0 ${linkClass}`}>
                  <WhatsAppIcon size={16} className="text-brass" />
                  Order on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 text-coco/75">
                <InstagramIcon size={16} className="text-brass" />
                {contact.instagramUrl ? (
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${tapClass} ${linkClass}`}>
                    {contact.instagramHandle ? `@${contact.instagramHandle}` : "Instagram"}
                  </a>
                ) : (
                  "Instagram coming soon"
                )}
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden="true" data-wordmark className="display mt-20 whitespace-nowrap text-[clamp(2.1rem,11.3vw,10.3rem)] leading-[0.85] tracking-[-0.04em] text-coco sm:mt-28">
          {brand.wordmark}
        </p>

        {credits.length > 0 && (
          <p className="mt-12 border-t border-coco/10 pt-6 text-sm leading-relaxed text-coco/60">
            Photo credits:{" "}
            {credits.map(({ label, credit }, i) => (
              <span key={credit.url}>
                {i > 0 && "; "}
                {label} by{" "}
                <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline decoration-coco/30 underline-offset-2 hover:text-brass">
                  {credit.author}
                </a>
                ,{" "}
                {credit.licenseUrl ? (
                  <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-coco/30 underline-offset-2 hover:text-brass">
                    {credit.license}
                  </a>
                ) : (
                  credit.license
                )}
                {credit.changes ? `, ${credit.changes}` : ""}
              </span>
            ))}
            . Free-licence photos from Wikimedia Commons, used until our own photos replace them.
          </p>
        )}

        {/* Extra space at the bottom on phones and tablets, so the round WhatsApp button never covers these links. */}
        <div className="mt-6 flex flex-col gap-4 border-t border-coco/10 pb-28 pt-8 text-sm text-coco/60 sm:flex-row sm:items-center sm:justify-between lg:pb-8">
          <p>
            &copy; {year} {brand.name}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className={`${tapClass} ${linkClass}`}>
              Privacy
            </Link>
            <a href="#home" className={`inline-flex min-h-11 items-center gap-2 lg:min-h-0 ${linkClass}`}>
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
