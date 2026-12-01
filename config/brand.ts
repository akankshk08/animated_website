/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 *  Everything a non-developer may need to change lives here:
 *  brand name, contact details, location, hours and site photos.
 *  Components read from this file — no need to edit them.
 *
 *  The words on the website (headlines, story, section text) live in
 *  config/content.ts. The MENU (dishes, photos, portions, prices) is
 *  managed in the admin dashboard at /admin, not here.
 * ─────────────────────────────────────────────────────────────
 */

/* ── Brand ─────────────────────────────────────────────────── */

export const brand = {
  /** Temporary name. Change it here and it updates everywhere (nav, footer, SEO, share cards). */
  name: "YOUR COASTAL KITCHEN",
  /** How the name is set in the logo and the large footer wordmark. */
  wordmark: "Your Coastal Kitchen",
  /** Shorter form used in tight spaces (browser tab, home-screen icon). */
  shortName: "Coastal Kitchen",
  tagline: "A Little Taste of the Coast.",
  description:
    "Authentic coastal Karnataka and Mangalorean-style food, freshly prepared and served from our food truck on the streets of Bangalore.",
  /** Public site URL, used for SEO and social share links. Set NEXT_PUBLIC_SITE_URL when you deploy. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  foundedYear: 2026,
} as const;

/* ── Contact ───────────────────────────────────────────────── */

export const contact = {
  /**
   * WhatsApp number in international format, digits only, no "+" or spaces.
   * Example: "919876543210" (91 = India). Leave empty until the number is final —
   * WhatsApp will still open with the message pre-filled and let the customer pick a chat.
   */
  whatsappNumber: "",
  whatsappMessage: "Hello! I would like to know more about your menu and today's availability.",

  /** Phone number for click-to-call, in international format, e.g. "+919876543210". Leave empty to show a placeholder. */
  phone: "",
  /** How the number is shown on the site, e.g. "+91 98765 43210". */
  phoneDisplay: "",

  /** Instagram profile URL and handle. Leave empty to show a placeholder. */
  instagramUrl: "",
  instagramHandle: "",

  /** Email address shown in Contact and in the privacy note. Leave empty to show a placeholder. */
  email: "",
} as const;

/* ── Location ──────────────────────────────────────────────── */

export const location = {
  city: "Bangalore",
  region: "Karnataka",
  country: "India",
  /**
   * Name of the operating spot once finalised, e.g. "Opposite XYZ Park, Indiranagar".
   * Leave empty to show "Exact spot announced soon".
   */
  spotName: "",
  /**
   * What Google Maps should search for. Use the full address once known.
   * For a precise pin, fill in `coordinates` instead.
   */
  mapsQuery: "Bangalore, Karnataka, India",
  coordinates: null as { lat: number; lng: number } | null,
  /** Map zoom level: ~11 for the whole city, ~16 for a street. */
  mapZoom: 11,
};

/** Opening hours. Replace "To be announced" with real times, e.g. "6:00 PM – 11:00 PM". */
export const hours: { days: string; time: string }[] = [
  { days: "Monday – Friday", time: "To be announced" },
  { days: "Saturday – Sunday", time: "To be announced" },
];

/* ── Photos ────────────────────────────────────────────────── */

/**
 * Photos: put files in /public/images. `src` is given WITHOUT an extension —
 * the site looks for .avif, .webp, .jpg, .jpeg or .png automatically.
 * If no file is found, an elegant placeholder is shown instead.
 * `brief` describes the shot so a photographer knows exactly what to capture.
 */
export type SiteImage = {
  src: string;
  alt: string;
  brief: string;
  /**
   * Credit for photos used under a free licence (e.g. from Wikimedia Commons).
   * Shown in the footer. Remove it when you replace the photo with your own.
   */
  credit?: PhotoCredit;
};

export type PhotoCredit = {
  author: string;
  license: string;
  /** Link to the licence text. */
  licenseUrl?: string;
  /** Link to the photo's source page. */
  url: string;
  /** What was changed, as the licence asks, e.g. "cropped and colour-graded". */
  changes?: string;
};

const commons = (author: string, page: string): PhotoCredit => ({
  author,
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  url: page,
  changes: "cropped and colour-graded",
});

/**
 * Stand-in dish photos: bundled photos that are not of your own food. While a dish uses
 * one of these, the menu shows a small "Serving suggestion" note on it. Uploading your own
 * photo for the dish in /admin replaces it and the note disappears automatically.
 */
export const standInDishPhotos = {
  label: "Serving suggestion",
  /** Credits for bundled dish photos used under a free licence (keyed by photo path). */
  credits: {
    "/images/neer-dose.jpg": commons("Harikrishnan N", "https://commons.wikimedia.org/wiki/File:Neer_Dose_-_Hotel_Latha,_Kota,_Udupi_-_Karnataka_-_PXL2415.jpg"),
  } as Record<string, PhotoCredit>,
};

/** Site photos outside the menu. Alt text describes what is actually in each photo. */
export const images = {
  hero: {
    src: "/images/hero-sukka-cutout.webp",
    alt: "Mangalorean chicken sukka in a clay pot lined with banana leaf, with curry leaves, grated coconut and lemon",
    brief:
      "Landscape 3:2, 3000px+: Chicken Sukka close-up in an iron kadai or brass bowl, steam rising, dark background, dark space on the left for the headline. Plus an 8-second steam video.",
  },
  storyMain: {
    src: "/images/story-kori-rotti",
    alt: "Crisp kori rotti on a banana leaf beside a bowl of coastal chicken curry, a halved coconut behind",
    brief: "Portrait 4:5: hands roasting masala in an iron kadai over flame, steam and warm light.",
  },
  storySmall: {
    src: "/images/story-chicken-chilli",
    alt: "Chicken chilli with green capsicum, onion and spring onion in a dark bowl",
    brief: "Square or portrait: freshly grated coconut and curry leaves next to a traditional grinding stone.",
  },
  cookingSpice: {
    src: "/images/story-spices",
    alt: "Dried red chillies, coriander seeds, black peppercorns and cumin in a stone bowl",
    brief: "Portrait 2:3: Byadgi chillies, coriander, pepper, cumin and fresh grated coconut on stone or brass, overhead.",
  },
  cookingMasala: {
    src: "/images/cooking-masala",
    alt: "Close-up of Mangalorean chicken sukka masala in a steel pot",
    brief: "Portrait 2:3 + 6-second video: bubbling masala or gravy, macro.",
    credit: commons("Denzil Sebastian", "https://commons.wikimedia.org/wiki/File:Chicken_Sukka_Mangalorean_Cusine.JPG"),
  },
  cookingTava: {
    src: "/images/cooking-tava",
    alt: "Neer dose batter spread on a hot tava, steam rising",
    brief: "Portrait 2:3 + 6-second video: the kadai or tava over a live flame.",
    credit: commons("Yakshitha", "https://commons.wikimedia.org/wiki/File:Pouring_neer_dosa_batter_to_pan.jpg"),
  },
  cookingLace: {
    src: "/images/cooking-lace",
    alt: "A thin, lacy neer dose cooking on a tava, seen from above",
    brief: "Portrait 2:3: a finished plate on banana leaf with steam, backlit.",
    credit: commons("Yakshitha", "https://commons.wikimedia.org/wiki/File:Neer_Dosa_(%E0%B2%A8%E0%B3%80%E0%B2%B0%E0%B3%81_%E0%B2%A6%E0%B3%8B%E0%B2%B8%E0%B3%86).jpg"),
  },
} satisfies Record<string, SiteImage>;

/* ── Original menu ─────────────────────────────────────────── */
/*
 * The menu is managed at /admin and stored in the database.
 * `npm run db:setup` imported this list once; editing it has no effect on
 * the website after that. Kept as the record of the starting menu.
 */

export type MenuItem = {
  id: string;
  name: string;
  /** Optional second line shown under the dish name. */
  localName?: string;
  /** Optional dish name in Kannada script. */
  nameKannada?: string;
  category?: string;
  description: string;
  /** Use a number (e.g. 180) once prices are final. Until then a string such as "Coming Soon" is shown. */
  price: number | string;
  veg: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  image: SiteImage;
};

export const currency = "₹";

export const menu: MenuItem[] = [
  {
    id: "chicken-sukka",
    name: "Chicken Sukka",
    localName: "Mangalorean dry roast",
    nameKannada: "ಚಿಕನ್ ಸುಕ್ಕ",
    category: "Signature Speciality",
    description:
      "Traditional coastal-style chicken cooked with aromatic roasted spices, coconut and curry leaves. Rich, spicy and packed with authentic Mangalorean flavours.",
    price: "Coming Soon",
    veg: false,
    spiceLevel: 3,
    image: {
      src: "/images/chicken-sukka-kadai.jpg",
      alt: "Chicken sukka in an iron kadai, coated in dark roasted masala with curry leaves, steam rising",
      brief:
        "Dry, semi-dry sukka: bite-sized chicken, thick dark reddish-brown roasted masala, visible roasted grated coconut, curry leaves, caramelised onions, very little gravy. Brass bowl or banana-leaf-lined plate.",
    },
  },
  {
    id: "chicken-gravy-kori-rotti",
    name: "Chicken Gravy with Kori Rotti",
    localName: "Kori Rotti",
    nameKannada: "ಕೋರಿ ರೊಟ್ಟಿ",
    description:
      "Traditional crispy kori rotti paired with rich, flavourful coastal chicken gravy prepared with authentic Mangalorean spices.",
    price: "Coming Soon",
    veg: false,
    spiceLevel: 2,
    image: {
      src: "/images/kori-rotti-bowl.jpg",
      alt: "Crisp kori rotti on a banana leaf beside a bowl of coastal chicken curry with curry leaves",
      brief:
        "Brass bowl of rich reddish-brown coastal chicken gravy, with separate crisp, thin kori rotti wafers alongside. Banana-leaf presentation.",
    },
  },
  {
    id: "mushroom-biryani",
    name: "Mushroom Biryani",
    nameKannada: "ಮಶ್ರೂಮ್ ಬಿರಿಯಾನಿ",
    description:
      "Aromatic basmati rice cooked with fresh mushrooms, fragrant spices and a delicious blend of herbs.",
    price: "Coming Soon",
    veg: true,
    spiceLevel: 1,
    image: {
      src: "/images/mushroom-biryani-handi.jpg",
      alt: "Mushroom biryani in a copper handi with fried onions and coriander, on a banana leaf, whole mushrooms beside it",
      brief:
        "Mushroom biryani in a brass handi: visible mushroom pieces, long-grain basmati, fried onions, coriander and mint on top.",
    },
  },
];

/*
 * Dishes added on 30 Nov 2026 from the owner's brief. `npm run db:setup` adds each one
 * once if no dish with the same name exists yet; after that, edit them in /admin.
 * The descriptions are drafts for the owner to confirm or rewrite in /admin.
 */
export const menuAdditions: (MenuItem & { categoryName: string })[] = [
  {
    id: "neer-dose",
    name: "Neer Dose",
    nameKannada: "ನೀರ್ ದೋಸೆ",
    categoryName: "Coastal Meals",
    description: "Soft, lacy rice crêpes, a Mangalorean favourite.",
    price: "Coming Soon",
    veg: true,
    spiceLevel: 0,
    image: {
      src: "/images/neer-dose-plate.jpg",
      alt: "Folded, lacy neer dose on a banana leaf in a brass plate",
      brief: "Neer Dose folded on banana leaf, overhead, plus a close-up of the lace texture. 4:5 and 1:1.",
    },
  },
  {
    id: "mangalorean-chicken-chilli",
    name: "Mangalorean Chicken Chilli",
    nameKannada: "ಚಿಕನ್ ಚಿಲ್ಲಿ",
    categoryName: "Chicken Specials",
    description: "Chicken tossed with chillies, Mangalorean style.",
    price: "Coming Soon",
    veg: false,
    spiceLevel: 3,
    image: {
      src: "/images/chicken-chilli-bowl.jpg",
      alt: "Chicken chilli with green capsicum, onion and spring onion in a dark bowl on a banana leaf",
      brief: "Chicken Chilli being tossed over the flame, plus plated. 4:5 + a 6-second video.",
    },
  },
];

/* ── Ingredient cut-outs ───────────────────────────────────── */
/*
 * Transparent ingredient photos (supplied by the owner on 1 Dec 2026) that float beside dishes.
 * `dishIngredients` says which ones appear with which dish in the menu (by the dish's slug).
 * Only list ingredients that really are in the dish. A dish not listed simply shows none.
 */
export const ingredients = {
  coconut: { src: "/images/ingredients/coconut.webp", width: 527, height: 494 },
  curryLeaves: { src: "/images/ingredients/curry-leaves.webp", width: 443, height: 556 },
  driedChillies: { src: "/images/ingredients/dried-chillies.webp", width: 539, height: 643 },
  garlic: { src: "/images/ingredients/garlic.webp", width: 515, height: 369 },
  wholeSpices: { src: "/images/ingredients/whole-spices.webp", width: 700, height: 347 },
} as const;

export type IngredientName = keyof typeof ingredients;

export const dishIngredients: Record<string, IngredientName[]> = {
  "chicken-sukka": ["coconut", "curryLeaves"],
  "chicken-gravy-kori-rotti": ["wholeSpices"],
  "mangalorean-chicken-chilli": ["driedChillies"],
  "mushroom-biryani": ["wholeSpices"],
};

/* ── Navigation ────────────────────────────────────────────── */

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Find Us", href: "#find-us" },
  { label: "Contact", href: "#contact" },
] as const;
