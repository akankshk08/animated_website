"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/links";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** On phones and tablets: a WhatsApp shortcut that appears once the visitor scrolls past the opening screen. */
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp (opens WhatsApp)"
      tabIndex={show ? undefined : -1}
      aria-hidden={!show}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brass text-kadai shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)] transition-[opacity,transform] duration-300 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon size={24} />
    </a>
  );
}
