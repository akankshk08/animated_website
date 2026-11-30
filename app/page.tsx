import { loadPublishedMenu } from "@/lib/data/menu";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Menu from "@/components/sections/Menu";
import Cooking from "@/components/sections/Cooking";
import FindUs from "@/components/sections/FindUs";
import StructuredData from "@/components/StructuredData";
import SiteMotion from "@/components/motion/SiteMotion";

// The menu comes from the database, so render on each request to always show the latest changes.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const menu = await loadPublishedMenu();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Story />
        <Menu items={menu} />
        <Cooking />
        <FindUs />
      </main>
      <SiteFooter menu={menu} />
      <FloatingWhatsApp />
      <StructuredData menu={menu} />
      <SiteMotion />
    </>
  );
}
