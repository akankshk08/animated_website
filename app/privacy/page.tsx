import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brand, contact } from "@/config/brand";
import { whatsappLink } from "@/lib/links";
import { Wordmark } from "@/components/ui/Wordmark";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${brand.name}'s website handles your information.`,
  alternates: { canonical: "/privacy" },
};

/*
 * Drafted from what this website actually does (November 2026). It is a starting template,
 * not legal advice — the owner should have it reviewed. Update it whenever a new service is added.
 */
const EFFECTIVE = "30 November 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-kadai/15 py-8">
      <h2 className="font-serif text-[1.65rem] font-semibold leading-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed text-kadai/85">{children}</div>
    </section>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline decoration-kadai/30 underline-offset-2 hover:text-leaf" } as const;

export default function PrivacyPage() {
  return (
    <div className="on-ivory min-h-[100svh] bg-coco text-kadai">
      <header className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="text-kadai">
          <Wordmark className="text-[1.3rem]" />
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-smoke hover:text-kadai">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to the site
        </Link>
      </header>

      <main id="main" className="mx-auto max-w-[46rem] px-5 pb-24 pt-10 sm:px-8">
        <h1 className="display text-[clamp(2.75rem,7vw,4.5rem)]">Privacy</h1>
        <p className="mt-5 text-lg leading-relaxed text-smoke">
          The short version: this website doesn’t ask for your details, doesn’t use advertising trackers and doesn’t sell anything about
          you. Here is everything it does, in plain words.
        </p>
        <p className="mt-3 text-sm text-smoke">Effective {EFFECTIVE}.</p>

        <div className="mt-10">
          <Section title="Who we are">
            <p>
              {brand.name} is a food truck in Bangalore serving coastal Karnataka and Mangalorean food. If you have a question about this
              page, contact us{" "}
              {contact.email ? (
                <>
                  at <a href={`mailto:${contact.email}`} {...ext}>{contact.email}</a>
                </>
              ) : (
                <>
                  on{" "}
                  <a href={whatsappLink("Hello! I have a question about your website's privacy page.")} {...ext}>
                    WhatsApp
                  </a>
                </>
              )}
              .
            </p>
          </Section>

          <Section title="Visit statistics">
            <p>
              To understand how many people visit and which pages they read, we use Vercel Web Analytics. It counts visits without cookies
              and without identifying you: we see totals such as page views, the country, the type of device and browser, and the website
              that linked to us. It never records your name, phone number or messages. Pages for our own staff are not counted.
            </p>
            <p>
              Vercel, who provide this service, describe how they handle data in{" "}
              <a href="https://vercel.com/legal/privacy-policy" {...ext}>
                Vercel’s privacy policy
              </a>
              .
            </p>
          </Section>

          <Section title="Hosting">
            <p>
              The site is hosted by Vercel. Like any web host, its servers briefly process technical details such as your IP address and
              browser type to deliver pages and keep the site secure. See{" "}
              <a href="https://vercel.com/legal/privacy-policy" {...ext}>
                Vercel’s privacy policy
              </a>
              .
            </p>
          </Section>

          <Section title="Ordering on WhatsApp">
            <p>
              When you tap a WhatsApp button, WhatsApp opens with a message already typed (for example, the dish and portion you chose).
              Nothing is sent until you press send, and we only receive what you send us. WhatsApp’s own{" "}
              <a href="https://www.whatsapp.com/legal/privacy-policy" {...ext}>
                privacy policy
              </a>{" "}
              applies to the chat. We use your messages only to answer you and take your order.
            </p>
          </Section>

          <Section title="Maps and social links">
            <p>
              The map of our location loads from Google Maps only if you tap “Show map”. From then on Google may receive your IP address and
              set its own cookies, under{" "}
              <a href="https://policies.google.com/privacy" {...ext}>
                Google’s privacy policy
              </a>
              . Links to Instagram and Google Maps directions open those services, whose own policies apply.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              The public website sets no cookies. A single sign-in cookie is used only on the private admin pages, so our staff can update
              the menu; visitors never receive it.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can browse the whole site without giving us any information. If you have messaged us and want us to delete our copy of
              the conversation, or want to know what we hold, just ask using the contact details above.
            </p>
          </Section>

          <Section title="Changes">
            <p>If we add a new service to the website, we will update this page and its effective date.</p>
          </Section>
        </div>
      </main>
    </div>
  );
}
