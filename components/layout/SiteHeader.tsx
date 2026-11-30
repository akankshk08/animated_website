"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, Menu, X } from "lucide-react";
import { brand, location, navLinks } from "@/config/brand";
import { whatsappLink } from "@/lib/links";
import { Wordmark } from "@/components/ui/Wordmark";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/**
 * Navigation. Clear over the opening photo; once the page scrolls it becomes a slim dark
 * capsule. A small chilli dot marks the chapter on screen. Phones get a full-screen menu.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Capsule style once the page has scrolled a little.
  useEffect(() => {
    // 4 · Shy navigation: slips away while scrolling down, returns the moment you scroll up.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > last + 4 && y > 160) setAway(true);
      else if (y < last - 4 || y <= 160) setAway(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which chapter is on screen.
  useEffect(() => {
    const targets = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Phone menu: lock the page, close on Escape, keep keyboard focus inside, close if the screen widens.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    // Wait a frame so the panel is visible (hidden elements can't take focus), then focus its first link.
    const focusTimer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close(true);
      if (e.key !== "Tab" || !panelRef.current || !toggleRef.current) return;
      const focusable = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a[href]")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && close();
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.clearTimeout(focusTimer);
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, close]);

  const capsule = scrolled && !open;
  const hidden = away && !open;

  return (
    <header
      data-intro-header
      onFocusCapture={() => setAway(false)}
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-transform duration-500 ease-[var(--ease-elegant)] ${hidden ? "-translate-y-[130%]" : "translate-y-0"}`}
    >
      <div
        className={`mx-auto border transition-[max-width,margin,background-color,border-color,border-radius] duration-500 ease-[var(--ease-elegant)] ${
          capsule
            ? "mx-3 mt-3 max-w-[1240px] rounded-full border-brass/25 bg-kadai/90 backdrop-blur-md lg:mx-auto"
            : open
              ? "max-w-none border-transparent bg-kadai"
              : "max-w-[1400px] border-transparent"
        }`}
      >
        <nav aria-label="Main" className={`flex h-16 items-center gap-6 lg:h-[4.5rem] ${capsule ? "px-5 lg:px-7" : "px-5 sm:px-8 lg:px-12"}`}>
          <a href="#home" onClick={() => close()} aria-label={`${brand.name} — back to top`} className="text-coco">
            <Wordmark className="text-[1.2rem] sm:text-[1.35rem]" />
          </a>

          <ul className="ml-auto hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`label relative block py-2 transition-colors duration-300 hover:text-brass ${isActive ? "text-coco" : "text-coco/75"}`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-1 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-chilli-bright transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="btn btn-primary btn-sm ml-auto hidden sm:inline-flex lg:ml-0"
          >
            <WhatsAppIcon size={16} />
            Order on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brass/50 text-coco transition-colors hover:border-brass hover:text-brass sm:ml-0 lg:hidden"
          >
            {open ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </nav>
      </div>

      {/* Phone and tablet menu */}
      <div
        id="site-menu"
        ref={panelRef}
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-0 -z-10 flex flex-col overflow-y-auto bg-kadai px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 transition-[clip-path,visibility] duration-700 ease-[var(--ease-curtain)] lg:hidden ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="flex flex-col">
          {navLinks.map((link, i) => (
            <li key={link.href} className="overflow-hidden border-b border-brass/20">
              {/* 13 · Curtain menu: links rise in one by one as the panel drops. */}
              <a
                href={link.href}
                onClick={() => close()}
                style={{ transitionDelay: open ? `${250 + i * 60}ms` : "0ms" }}
                className={`display block py-4 text-[2.6rem] leading-tight text-coco transition-[transform,color] duration-700 ease-[var(--ease-elegant)] hover:text-brass ${open ? "translate-y-0" : "translate-y-full"}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-10">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={() => close()} className="btn btn-primary w-full">
            <WhatsAppIcon size={18} />
            Order on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-ash">
            <MapPin size={15} aria-hidden="true" className="text-brass" />
            {location.city}, {location.region}
          </p>
        </div>
      </div>
    </header>
  );
}
