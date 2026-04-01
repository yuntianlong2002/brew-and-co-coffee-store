import { pgTable, serial, text, integer, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  origin: text("origin").notNull(),
  roastLevel: text("roast_level").notNull(),
  description: text("description").notNull(),
  price: doublePrecision("price").notNull(),
  weightGrams: integer("weight_grams").notNull(),
  imageUrl: text("image_url").notNull(),
  stock: integer("stock").notNull().default(100),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;
