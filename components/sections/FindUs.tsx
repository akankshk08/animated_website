import { ArrowUpRight, Mail, Navigation, Phone } from "lucide-react";
import { contact, hours, location } from "@/config/brand";
import { findUsContent } from "@/config/content";
import { directionsLink, mapEmbedUrl, phoneLink, whatsappLink } from "@/lib/links";
import MapFacade from "@/components/ui/MapFacade";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

type ContactRow = {
  key: string;
  icon: React.ReactNode;
  label: string;
  detail: string;
  /** Missing until the detail is filled in config/brand.ts — the row then shows as a placeholder. */
  href: string | null;
  external?: boolean;
  srNote?: string;
};

function contactRows(): ContactRow[] {
  const tel = phoneLink();
  return [
    {
      key: "whatsapp",
      icon: <WhatsAppIcon size={22} />,
      label: "WhatsApp",
      detail: "Orders and today’s menu",
      href: whatsappLink(),
      external: true,
      srNote: "(opens WhatsApp)",
    },
    {
      key: "phone",
      icon: <Phone size={21} strokeWidth={1.6} aria-hidden="true" />,
      label: "Call",
      detail: tel ? contact.phoneDisplay || contact.phone : "Number coming soon",
      href: tel,
    },
    {
      key: "instagram",
      icon: <InstagramIcon size={21} />,
      label: "Instagram",
      detail: contact.instagramHandle ? `@${contact.instagramHandle}` : "Handle coming soon",
      href: contact.instagramUrl || null,
      external: true,
      srNote: "(opens Instagram)",
    },
    {
      key: "email",
      icon: <Mail size={21} strokeWidth={1.6} aria-hidden="true" />,
      label: "Email",
      detail: contact.email || "Email coming soon",
      href: contact.email ? `mailto:${contact.email}` : null,
    },
  ];
}

/** Find the truck (spot, hours, map, directions) and Contact (WhatsApp, call, Instagram, email). */
export default function FindUs() {
  const place = location.spotName || `${location.city}, ${location.region}`;
  const rows = contactRows();

  return (
    <section id="find-us" aria-labelledby="find-heading" className="on-ivory relative bg-coco text-kadai">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <header className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="find-heading" data-rise className="display text-[clamp(2.75rem,6vw,5.5rem)]">
            {findUsContent.heading}
          </h2>
          <p data-reveal-stagger className="max-w-[32rem] text-lg leading-relaxed text-smoke lg:pb-2">{findUsContent.intro}</p>
        </header>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div data-reveal-stagger className="lg:col-span-5">
            <dl className="divide-y divide-kadai/15 border-y border-kadai/15">
              <div className="py-6">
                <dt className="text-sm text-smoke">Where</dt>
                <dd className="mt-1">
                  <address className="not-italic">
                    <span className="block font-serif text-[1.75rem] font-semibold leading-tight">{place}</span>
                    <span className="mt-1 block text-smoke">
                      {location.spotName ? `${location.city}, ${location.country}` : "Exact spot announced soon"}
                    </span>
                  </address>
                </dd>
              </div>
              <div className="py-6">
                <dt className="text-sm text-smoke">Opening hours</dt>
                <dd className="mt-2">
                  <table className="w-full text-left">
                    <caption className="sr-only">Opening hours</caption>
                    <tbody>
                      {hours.map((h) => (
                        <tr key={h.days}>
                          <th scope="row" className="py-1 pr-4 font-normal text-smoke">
                            {h.days}
                          </th>
                          <td className="py-1 text-right font-semibold">{h.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={directionsLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                <Navigation size={16} aria-hidden="true" />
                Get directions
                <span className="sr-only">(opens Google Maps)</span>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-ink">
                <WhatsAppIcon size={17} />
                Ask where we are today
                <span className="sr-only">(opens WhatsApp)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MapFacade embedUrl={mapEmbedUrl()} title={`Map showing ${place}`} place={place} note={findUsContent.mapNote} />
          </div>
        </div>

        <div id="contact" className="mt-24 grid scroll-mt-24 gap-10 border-t border-kadai/15 pt-16 lg:mt-32 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 data-rise className="display text-[clamp(2.25rem,4vw,3.5rem)]">{findUsContent.contactHeading}</h3>
            <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-smoke">{findUsContent.contactIntro}</p>
          </div>
          <ul data-reveal-stagger className="divide-y divide-kadai/15 border-y border-kadai/15 lg:col-span-7">
            {rows.map((row) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-kadai/20 text-leaf">{row.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[1.6rem] font-semibold leading-tight">{row.label}</span>
                    <span className="block text-smoke">{row.detail}</span>
                  </span>
                </>
              );
              return (
                <li key={row.key}>
                  {row.href ? (
                    <a
                      href={row.href}
                      {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex min-h-20 items-center gap-5 py-5 transition-colors hover:text-leaf"
                    >
                      {inner}
                      <ArrowUpRight size={22} aria-hidden="true" className="shrink-0 text-brass-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      {row.srNote && <span className="sr-only">{row.srNote}</span>}
                    </a>
                  ) : (
                    <div className="flex min-h-20 items-center gap-5 py-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
