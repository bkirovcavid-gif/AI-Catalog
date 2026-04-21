import { pgTable, serial, text, boolean, uniqueIndex } from "drizzle-orm/pg-core";

export const aisTable = pgTable(
  "ais",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    websiteUrl: text("website_url").notNull(),
    logoUrl: text("logo_url").notNull(),
    category: text("category").notNull(),
    pricing: text("pricing").notNull(),
    isPopular: boolean("is_popular").notNull().default(false),
    descriptionEn: text("description_en").notNull().default(""),
    descriptionRu: text("description_ru").notNull().default(""),
    descriptionTr: text("description_tr").notNull().default(""),
    descriptionZh: text("description_zh").notNull().default(""),
  },
  (t) => ({
    slugIdx: uniqueIndex("ais_slug_idx").on(t.slug),
  }),
);

export type Ai = typeof aisTable.$inferSelect;
export type InsertAi = typeof aisTable.$inferInsert;
