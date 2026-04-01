import { db, productsTable } from "@workspace/db";
import { logger } from "./logger";

const seedProducts = [
  {
    name: "Yirgacheffe Natural",
    origin: "Ethiopia",
    roastLevel: "light",
    description:
      "A bright and floral single-origin from the birthplace of coffee. Expect notes of blueberry, jasmine, and lemon zest with a wine-like complexity.",
    price: 18.5,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
    stock: 150,
  },
  {
    name: "Huila Washed",
    origin: "Colombia",
    roastLevel: "medium",
    description:
      "Sourced from family farms in the Huila department. Sweet caramel, red apple, and a milk chocolate finish. Exceptionally clean and balanced.",
    price: 16.0,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80",
    stock: 200,
  },
  {
    name: "Antigua Dark Roast",
    origin: "Guatemala",
    roastLevel: "dark",
    description:
      "Bold and smoky with a full body. Dark chocolate, toasted walnut, and brown sugar make this the perfect espresso blend.",
    price: 15.0,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80",
    stock: 180,
  },
  {
    name: "Sidama Honey Process",
    origin: "Ethiopia",
    roastLevel: "light",
    description:
      "Honey-processed beans from Sidama deliver a distinctive sweetness. Peach, tropical fruit, and brown sugar with a thick, syrupy body.",
    price: 21.0,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    stock: 100,
  },
  {
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    roastLevel: "dark",
    description:
      "Earthy and complex with a heavy body. Cedar, dark chocolate, and smoky herbs define this iconic Indonesian roast.",
    price: 14.5,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80",
    stock: 120,
  },
  {
    name: "Morning Blend",
    origin: "Colombia, Ethiopia",
    roastLevel: "medium",
    description:
      "Our house blend designed for the perfect morning cup. A balance of bright citrus from Ethiopia and the smooth chocolate of Colombian beans.",
    price: 13.0,
    weightGrams: 250,
    imageUrl: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80",
    stock: 250,
  },
];

export async function seedIfEmpty(): Promise<void> {
  const existing = await db.select().from(productsTable).limit(1);
  if (existing.length > 0) {
    logger.info("Products already seeded, skipping.");
    return;
  }

  logger.info("Seeding initial coffee products...");
  await db.insert(productsTable).values(seedProducts);
  logger.info({ count: seedProducts.length }, "Products seeded successfully.");
}
