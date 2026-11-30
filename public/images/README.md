# Photography

Drop photos into this folder using the file names below (any of `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`),
then rebuild/redeploy. Next.js resizes and compresses them for fast loading, so upload the best-quality original
you have (ideally 2400–3000px on the long edge). Alt text and credits are set in `config/brand.ts` → `images`.

**Dish photos** are managed in the admin dashboard (`/admin` → edit a dish → photo). The dish photos bundled here are
stand-ins and show a small "Serving suggestion" note on the menu until you upload your own.

## Where each photo appears

| File | Where it appears | Current photo | Shot brief for your own |
|------|------------------|---------------|-------------------------|
| `story-cooking` | Hero (opening screen) | Existing photo (source unknown — please confirm) | Landscape 3:2, 3000px+: Chicken Sukka close-up in an iron kadai or brass bowl, steam, dark background, dark space on the left for the headline. Plus an 8-second steam video. |
| `story-kori-sukka` | Our Story (large) | Yakshitha, CC BY-SA 4.0, Wikimedia Commons | Portrait 4:5: hands roasting masala in an iron kadai over flame, steam and warm light. |
| `story-coconut` | Our Story (small) | Existing photo (source unknown) | Grated coconut and curry leaves beside a grinding stone. |
| `story-spices` | Cooking strip: Spice | Existing photo (source unknown) | Portrait 2:3: Byadgi chillies, coriander, pepper, cumin on stone or brass, overhead. |
| `cooking-masala` | Cooking strip: Masala | Denzil Sebastian, CC BY-SA 4.0, Wikimedia Commons | Portrait 2:3 + 6-second video: bubbling masala, macro. |
| `cooking-tava` | Cooking strip: Tava | Yakshitha, CC BY-SA 4.0, Wikimedia Commons | Portrait 2:3 + 6-second video: the tava or kadai over a live flame. |
| `cooking-lace` | Cooking strip: Lace | Yakshitha, CC BY-SA 4.0, Wikimedia Commons | Portrait 2:3: a finished plate on banana leaf, backlit steam. |
| `chicken-sukka.jpg`, `kori-rotti.jpg`, `chicken-chilli.jpg` | Menu stand-ins | Supplied by the owner (30 Nov 2026) as transparent cutouts, placed on the brand's green backdrop. They appear AI-generated and keep the generator's small sparkle mark. Originals: `assets/dish-cutouts/` | 4:5 and 3:2 of each plated dish, ideally your own food. |
| `mushroom-biryani.jpg` | Menu stand-in (imported once) | Existing photo (source unknown) | 4:5 and 3:2 of the plated dish. |
| `neer-dose.jpg` | Menu stand-in for Neer Dose | Harikrishnan N, CC BY-SA 4.0, Wikimedia Commons | Neer Dose folded on banana leaf, overhead, plus a lace close-up. |

The Wikimedia Commons photos were cropped and colour-graded to match the site (the licence allows this, with credit).
Remove a photo's `credit` in `config/brand.ts` when you replace it with your own.

## Look and feel (for a photographer)

- **Light:** one warm light from the side or behind, deep soft shadows — night-market warmth, not a white studio.
- **Surfaces:** iron kadai, brass, banana leaf, laterite stone, dark wood. No white plates or busy props.
- **Food:** real texture — roasted masala, oil sheen, crisp rotti edges, lacy neer dose, rising steam.
- **Colour:** true-to-life food colour, deep greens, warm highlights; one consistent grade on every image.
- **Framing:** close and confident, with dark space on one side for text; shoot every dish in portrait (4:5) and landscape (3:2).
