/**
 * ─────────────────────────────────────────────────────────────
 *  SITE WORDING
 *  The words on the public website, chapter by chapter.
 *  Change the text here; the components read it.
 *
 *  Brand name, contact details, location, hours and photos: config/brand.ts
 *  Dishes, prices and dish photos: the admin dashboard at /admin
 * ─────────────────────────────────────────────────────────────
 */

import { images } from "./brand";

/** Opening screen. Each headline entry is one line. */
export const heroContent = {
  headline: ["The taste", "of the coast."],
  intro:
    "Authentic Mangalorean and coastal Karnataka food, freshly prepared and served from our food truck in Bangalore.",
  primaryCta: { label: "Explore the menu", href: "#menu" },
  secondaryCta: { label: "Find the truck", href: "#find-us" },
  /** Small line along the bottom of the first screen. */
  place: "Bangalore, Karnataka",
};

/** Our Story chapter. */
export const storyContent = {
  /** The large opening sentence. */
  statement:
    "Coconut, curry leaves and fiery red chillies. The flavours of coastal Karnataka, brought to the streets of Bangalore.",
  /** Chapter title, one entry per line. */
  heading: ["Rooted in Kudla.", "Served with soul."],
  paragraphs: [
    "We come from Mangalore, known locally as Kudla, and we bring the flavours and food traditions of coastal Karnataka to Bangalore.",
    "Inspired by the rich culinary heritage of Mangalore and the surrounding coastal regions, our goal is simple: serve authentic, freshly prepared food that brings people closer to the taste of home.",
  ],
  quote: "Roasted spices, fresh coconut and curry leaves: the scent of a coastal kitchen, served at the roadside.",
  facts: [
    { label: "We come from", value: "Mangalore" },
    { label: "We cook", value: "Coastal food" },
    { label: "Served in", value: "Bangalore" },
  ],
  photos: { main: images.storyMain, small: images.storySmall },
};

/** Menu chapter. The dishes themselves come from /admin. */
export const menuContent = {
  heading: "The menu",
  intro: "Freshly prepared coastal plates. Pick a dish and message us on WhatsApp to order.",
  /** Shown while no dish has a price yet. */
  pricesNote: "Our full menu and prices are being finalised. Message us to hear what’s cooking today.",
  ctaLabel: "Today’s availability",
  empty: {
    title: "Our menu is being updated",
    text: "Message us on WhatsApp to hear what’s cooking today.",
  },
};

/** The Cooking Experience chapter: a strip of close-up photographs. */
export const cookingContent = {
  heading: "Fire, spice and steam",
  intro: "The coastal kitchen, up close: the spices, the masala and the tava.",
  frames: [
    { word: "Spice", caption: "Dried red chillies and whole spices", image: images.cookingSpice },
    { word: "Masala", caption: "Chicken sukka masala in the kadai", image: images.cookingMasala },
    { word: "Tava", caption: "Neer dose batter on a hot tava", image: images.cookingTava },
    { word: "Lace", caption: "A neer dose, thin as lace", image: images.cookingLace },
  ],
};

/** Find Us and Contact chapter. */
export const findUsContent = {
  heading: "Find the truck",
  intro: "We’re bringing coastal flavours to the streets of Bangalore. Here’s where and when to find us.",
  mapNote: "The map loads from Google Maps only when you tap the button.",
  contactHeading: "Talk to us",
  contactIntro: "For orders, today’s menu or anything else, message us on WhatsApp.",
};
