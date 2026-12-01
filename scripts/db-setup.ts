/**
 * Prepares the database: applies migrations, then (only the very first time)
 * creates the starter categories and imports the existing menu from config/brand.ts.
 *
 *   npm run db:setup
 *
 * Safe to run again: migrations are applied once, and the import never repeats,
 * so products you later edit or delete in the admin are left alone.
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { and, eq, isNull, max, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { menu, menuAdditions } from "../config/brand";
import { hashPassword } from "../lib/auth/password";
import { connectionOptions } from "../lib/db/connection";
import * as schema from "../lib/db/schema";
import { slugify } from "../lib/slug";

const STARTER_CATEGORIES = ["Chicken Specials", "Coastal Meals", "Biryani", "Vegetarian", "Other"];
const ORIGINAL_CATEGORY: Record<string, string> = {
  "chicken-sukka": "Chicken Specials",
  "chicken-gravy-kori-rotti": "Coastal Meals",
  "mushroom-biryani": "Biryani",
};
const SEED_FLAG = "seeded_v1";
/** Second one-time step: dishes added from the owner's brief, plus Kannada names. */
const ADDITIONS_FLAG = "menu_additions_v1";
/** Third one-time step: bundled dish photos replaced on 30 Nov 2026 (new file names so caches refresh). */
const PHOTO_REFRESH_FLAG = "dish_photo_refresh_v1";
const PHOTO_REFRESH = [
  {
    slug: "chicken-sukka",
    from: "/images/chicken-sukka.jpg",
    oldDescription: "Mangalorean dry Chicken Sukka — bite-sized chicken in a dark roasted masala with curry leaves, served in a brass bowl on a banana leaf",
  },
  {
    slug: "chicken-gravy-kori-rotti",
    from: "/images/kori-rotti.jpg",
    oldDescription: "Crisp, paper-thin kori rotti beside a bowl of rich coastal chicken gravy",
  },
  { slug: "mangalorean-chicken-chilli", from: "/images/chicken-chilli.jpg", oldDescription: "Red chilli chicken tossed in a dark pan" },
];
/** Fourth one-time step: the owner's new dark, warm dish photos of 1 Dec 2026 replace the bundled ones. */
const PHOTO_REFRESH_V2_FLAG = "dish_photo_refresh_v2";
const PHOTO_REFRESH_V2 = [
  {
    slug: "chicken-sukka",
    from: "/images/chicken-sukka-plate.jpg",
    oldDescription: "Mangalorean chicken sukka in a clay pot lined with banana leaf, with curry leaves, grated coconut and lemon",
  },
  {
    slug: "chicken-gravy-kori-rotti",
    from: "/images/kori-rotti-plate.jpg",
    oldDescription: "Crisp kori rotti on a banana leaf beside a clay pot of coastal chicken curry",
  },
  {
    slug: "mangalorean-chicken-chilli",
    from: "/images/chicken-chilli-plate.jpg",
    oldDescription: "Chicken chilli in a white dish, topped with spring onion, coriander and green chilli",
  },
  { slug: "neer-dose", from: "/images/neer-dose.jpg", oldDescription: "Folded neer dose on a banana leaf with coconut chutney" },
  {
    slug: "mushroom-biryani",
    from: "/images/mushroom-biryani.jpg",
    oldDescription: "Mushroom biryani in a copper handi — long-grain basmati with mushrooms, fried onions and herbs, on a banana leaf",
  },
];

function findImage(src: string): string | null {
  for (const ext of ["", ".avif", ".webp", ".jpg", ".jpeg", ".png"]) {
    const candidate = src + ext;
    if (/\.(avif|webp|jpe?g|png)$/i.test(candidate) && fs.existsSync(path.join(process.cwd(), "public", candidate))) {
      return candidate;
    }
  }
  return null;
}

async function main() {
  if (process.env.VERCEL && !process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set in Vercel → Settings → Environment Variables. Add your Turso database URL and redeploy.");
  }
  const url = process.env.DATABASE_URL ?? "file:./data/app.db";
  const client = createClient(connectionOptions(url, process.env.DATABASE_AUTH_TOKEN));
  const db = drizzle(client, { schema });

  console.log(`Applying migrations to ${url.startsWith("file:") ? url : url.replace(/\/\/.*@/, "//***@")} …`);
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });

  await createFirstAdmin(db);

  const seeded = await db.select().from(schema.appMeta).where(eq(schema.appMeta.key, SEED_FLAG));
  if (seeded.length > 0) {
    console.log("Starter data already imported.");
  } else {
    await importStarterMenu(db);
  }
  await addMenuAdditions(db);
  await refreshDishPhotos(db, PHOTO_REFRESH_FLAG, PHOTO_REFRESH);
  await refreshDishPhotos(db, PHOTO_REFRESH_V2_FLAG, PHOTO_REFRESH_V2);

  console.log("Database ready.");
  client.close();
}

type Db = ReturnType<typeof drizzle<typeof schema>>;

async function importStarterMenu(db: Db) {
  await db.transaction(async (tx) => {
    const categoryIds = new Map<string, number>();
    for (const [i, name] of STARTER_CATEGORIES.entries()) {
      const slug = slugify(name);
      const existing = await tx.select().from(schema.categories).where(eq(schema.categories.slug, slug));
      const id =
        existing[0]?.id ??
        (await tx.insert(schema.categories).values({ name, slug, sortOrder: i }).returning({ id: schema.categories.id }))[0].id;
      categoryIds.set(name, id);
    }

    for (const [i, item] of menu.entries()) {
      const exists = await tx.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, item.id));
      if (exists.length) continue;
      const categoryName = ORIGINAL_CATEGORY[item.id] ?? "Other";
      await tx.insert(schema.products).values({
        name: item.name,
        slug: item.id,
        subtitle: item.localName ?? null,
        nameKannada: item.nameKannada ?? null,
        shortDescription: item.description,
        description: item.description,
        imageUrl: findImage(item.image.src),
        imageAlt: item.image.alt,
        categoryId: categoryIds.get(categoryName) ?? null,
        isVeg: item.veg,
        spiceLevel: item.spiceLevel ?? 0,
        // The original menu showed a "Signature Speciality" badge; that is now the Featured toggle.
        isFeatured: item.category === "Signature Speciality",
        isAvailable: true,
        isPublished: true,
        sortOrder: i,
      });
      console.log(`Imported "${item.name}" (no portions yet — prices show "Coming Soon" until you add them).`);
    }

    await tx.insert(schema.appMeta).values({ key: SEED_FLAG, value: new Date().toISOString() });
  });
}

/**
 * Runs once per database (on new and existing ones): adds the dishes from config/brand.ts
 * `menuAdditions` and fills in Kannada names. It only ever ADDS: a dish is skipped if one with
 * the same name or slug already exists, and a Kannada name is only written where none is set,
 * so nothing edited in /admin is overwritten.
 */
async function addMenuAdditions(db: Db) {
  const done = await db.select().from(schema.appMeta).where(eq(schema.appMeta.key, ADDITIONS_FLAG));
  if (done.length > 0) return;

  await db.transaction(async (tx) => {
    // Place new dishes right after the kori rotti dish (ties keep insertion order), else at the end.
    const anchor = await tx
      .select({ sortOrder: schema.products.sortOrder })
      .from(schema.products)
      .where(eq(schema.products.slug, "chicken-gravy-kori-rotti"));
    const [{ last }] = await tx.select({ last: max(schema.products.sortOrder) }).from(schema.products);
    const sortOrder = anchor[0]?.sortOrder ?? (last ?? -1) + 1;

    for (const item of menuAdditions) {
      const clash = await tx
        .select({ id: schema.products.id })
        .from(schema.products)
        .where(sql`${schema.products.slug} = ${item.id} OR lower(${schema.products.name}) = lower(${item.name})`)
        .limit(1);
      if (clash.length) continue;
      const category = await tx
        .select({ id: schema.categories.id })
        .from(schema.categories)
        .where(eq(schema.categories.slug, slugify(item.categoryName)))
        .limit(1);
      await tx.insert(schema.products).values({
        name: item.name,
        slug: item.id,
        subtitle: item.localName ?? null,
        nameKannada: item.nameKannada ?? null,
        shortDescription: item.description,
        description: item.description,
        imageUrl: findImage(item.image.src),
        imageAlt: item.image.alt,
        categoryId: category[0]?.id ?? null,
        isVeg: item.veg,
        spiceLevel: item.spiceLevel ?? 0,
        isFeatured: false,
        isAvailable: true,
        isPublished: true,
        sortOrder,
      });
      console.log(`Added "${item.name}" to the menu (no portions yet — prices show as coming soon until you add them).`);
    }

    for (const item of [...menu, ...menuAdditions]) {
      if (!item.nameKannada) continue;
      await tx
        .update(schema.products)
        .set({ nameKannada: item.nameKannada })
        .where(and(eq(schema.products.slug, item.id), isNull(schema.products.nameKannada)));
    }

    await tx.insert(schema.appMeta).values({ key: ADDITIONS_FLAG, value: new Date().toISOString() });
  });
}

/**
 * Runs once per database: moves dishes from the replaced bundled photos to the new ones, and refreshes
 * their photo description. Only rows still using the OLD bundled photo change, and a description is only
 * replaced if it is still the original wording — anything set in /admin is left alone.
 */
async function refreshDishPhotos(db: Db, flag: string, changes: { slug: string; from: string; oldDescription: string }[]) {
  const done = await db.select().from(schema.appMeta).where(eq(schema.appMeta.key, flag));
  if (done.length > 0) return;
  const all = [...menu, ...menuAdditions];
  await db.transaction(async (tx) => {
    for (const { slug, from, oldDescription } of changes) {
      const item = all.find((m) => m.id === slug);
      const to = item ? findImage(item.image.src) : null;
      if (!item || !to) continue;
      await tx
        .update(schema.products)
        .set({ imageAlt: item.image.alt })
        .where(and(eq(schema.products.slug, slug), eq(schema.products.imageUrl, from), eq(schema.products.imageAlt, oldDescription)));
      await tx.update(schema.products).set({ imageUrl: to }).where(and(eq(schema.products.slug, slug), eq(schema.products.imageUrl, from)));
    }
    await tx.insert(schema.appMeta).values({ key: flag, value: new Date().toISOString() });
  });
}

/**
 * For browser-only deployments: if no admin exists yet and ADMIN_EMAIL + ADMIN_PASSWORD are set
 * (e.g. in Vercel's environment variables), create that first admin. Never changes an existing admin.
 */
async function createFirstAdmin(db: ReturnType<typeof drizzle<typeof schema>>) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await db.select({ id: schema.admins.id }).from(schema.admins).limit(1);
  if (existing.length) {
    console.log("An admin already exists — ADMIN_EMAIL/ADMIN_PASSWORD ignored. You can remove them from your settings.");
    return;
  }
  await db.insert(schema.admins).values({ email, passwordHash: await hashPassword(password) });
  console.log(`First admin created for ${email}. Remove ADMIN_PASSWORD from your settings now.`);
}

main().catch((err) => {
  console.error("Database setup failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
