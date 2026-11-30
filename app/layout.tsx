import type { Metadata, Viewport } from "next";
import { Anek_Kannada, Fraunces } from "next/font/google";
import { brand } from "@/config/brand";
import SiteAnalytics from "@/components/layout/SiteAnalytics";
import "./globals.css";

/** Display face: headlines, dish names, prices. Variable, with the soft and optical-size axes. */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

/** Text face: body, labels, buttons, and Kannada dish names (Kannada glyphs load only when used). */
const anek = Anek_Kannada({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

const title = `${brand.name} — Coastal Karnataka Food Truck in Bangalore`;
const description =
  "Authentic Mangalorean and coastal Karnataka street food in Bangalore. Chicken Sukka, Kori Rotti, Neer Dose, Mangalorean Chicken Chilli and more — freshly prepared from our food truck. Order on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description,
  applicationName: brand.name,
  keywords: [
    "Mangalorean food Bangalore",
    "coastal Karnataka food",
    "food truck Bangalore",
    "Chicken Sukka",
    "Kori Rotti",
    "Neer Dose",
    "Mangalorean Chicken Chilli",
    "Mushroom Biryani",
    "Mangalorean street food",
    "Kudla food",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: brand.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#121411",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${anek.variable}`}>
      <body className="min-h-screen overflow-x-clip">
        {/* Opening scene: hide the hero's parts until the animation takes over (home page, first view per visit,
            motion allowed). A 3.5 s safety switch shows everything if the animation code never runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("yck-intro-seen"))return;d.classList.add("intro-pending");setTimeout(function(){d.classList.remove("intro-pending")},3500)}catch(e){}})();`,
          }}
        />
        <a
          href="#main"
          className="label sr-only z-[100] rounded-full bg-brass px-5 py-3 text-kadai focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        {/* Cookie-free visit counts, only on the live site (Vercel). See /privacy. */}
        {process.env.VERCEL ? <SiteAnalytics /> : null}
      </body>
    </html>
  );
}
