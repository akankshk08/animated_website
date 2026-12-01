# Photography

Drop photos into this folder using the file names below (any of `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`),
then rebuild/redeploy. Next.js resizes and compresses them for fast loading, so upload the best-quality original
you have (ideally 2400–3000px on the long edge). Alt text and credits are set in `config/brand.ts` → `images`.

**Dish photos** are managed in the admin dashboard (`/admin` → edit a dish → photo). The dish photos bundled here are
stand-ins and show a small "Serving suggestion" note on the menu until you upload your own.

## Where each photo appears

| File | Where it appears | Current photo | Shot brief for your own |
|------|------------------|---------------|-------------------------|
| `hero-sukka-cutout.webp` | Hero (opening screen), the floating plate | Owner's Chicken Sukka cutout (30 Nov 2026, AI-generated, sparkle mark kept). Original: `assets/dish-cutouts/` | Landscape 3:2, 3000px+: Chicken Sukka close-up in an iron kadai or brass bowl, steam, dark background. |
| `ingredients/*.webp` | Floating ingredients (hero, story, menu frame) | Supplied by the owner (1 Dec 2026) as transparent cutouts | — |
| `story-kori-rotti.jpg` | Our Story (large) | Crop of the owner's Kori Rotti photo (1 Dec 2026, AI-generated) | Portrait 4:5: hands roasting masala in an iron kadai over flame, steam and warm light. |
| `story-chicken-chilli.jpg` | Our Story (small) | Crop of the owner's Chicken Chilli photo (1 Dec 2026, AI-generated) | Grated coconut and curry leaves beside a grinding stone. |
| `cooking-spices-stone.jpg` | Cooking strip: Spice | Supplied by the owner (1 Dec 2026, AI-generated) | Portrait 2:3: Byadgi chillies, coriander, pepper, cumin on stone or brass, overhead. |
| `cooking-sukka-kadai.jpg` | Cooking strip: Masala | Supplied by the owner (1 Dec 2026, AI-generated) | Portrait 2:3 + 6-second video: bubbling masala, macro. |
| `cooking-tava-pour.jpg` | Cooking strip: Tava | Supplied by the owner (1 Dec 2026, AI-generated) | Portrait 2:3 + 6-second video: the tava or kadai over a live flame. |
| `cooking-lace-tava.jpg` | Cooking strip: Lace | Supplied by the owner (1 Dec 2026, AI-generated) | Portrait 2:3: a finished plate on banana leaf, backlit steam. |
| `chicken-sukka-kadai.jpg`, `kori-rotti-bowl.jpg`, `chicken-chilli-bowl.jpg`, `neer-dose-plate.jpg`, `mushroom-biryani-handi.jpg` | Menu stand-ins (since 1 Dec 2026) | Supplied by the owner; they appear AI-generated. The printed "Serving suggestion" text was cropped off Neer Dose and Biryani, and a pixelated patch on the Biryani photo was painted over | 4:5 and 3:2 of each plated dish, ideally your own food. |
| `*-plate.jpg`, `neer-dose.jpg`, `mushroom-biryani.jpg`, `story-*` (older) | No longer used by default; kept so a dish still pointing at them in /admin keeps working | Earlier stand-ins | — |

The Wikimedia Commons photos were cropped and colour-graded to match the site (the licence allows this, with credit).
Remove a photo's `credit` in `config/brand.ts` when you replace it with your own.

## Look and feel (for a photographer)

- **Light:** one warm light from the side or behind, deep soft shadows — night-market warmth, not a white studio.
- **Surfaces:** iron kadai, brass, banana leaf, laterite stone, dark wood. No white plates or busy props.
- **Food:** real texture — roasted masala, oil sheen, crisp rotti edges, lacy neer dose, rising steam.
- **Colour:** true-to-life food colour, deep greens, warm highlights; one consistent grade on every image.
- **Framing:** close and confident, with dark space on one side for text; shoot every dish in portrait (4:5) and landscape (3:2).
