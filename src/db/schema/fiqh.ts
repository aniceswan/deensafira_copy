import { sqliteTable, text, integer, uniqueIndex } from "drizzle-orm/sqlite-core";
import { ayahs } from "./quran";
import { hadiths } from "./hadith";

export const fiqhCategories = sqliteTable("fiqh_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  nameArabic: text("name_arabic"),
  name: text("name").notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const fiqhSubcategories = sqliteTable(
  "fiqh_subcategories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    categoryId: integer("category_id")
      .notNull()
      .references(() => fiqhCategories.id),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [
    uniqueIndex("idx_subcategory_slug").on(table.categoryId, table.slug),
  ]
);

export const fiqhArticles = sqliteTable(
  "fiqh_articles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    subcategoryId: integer("subcategory_id")
      .notNull()
      .references(() => fiqhSubcategories.id),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    content: text("content").notNull(), // markdown
    summary: text("summary"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: text("created_at").notNull().default(""),
    updatedAt: text("updated_at").notNull().default(""),
  },
  (table) => [
    uniqueIndex("idx_article_slug").on(table.subcategoryId, table.slug),
  ]
);

// Cross-reference table linking fiqh articles to Quran ayahs or Hadiths
export const fiqhDalil = sqliteTable("fiqh_dalil", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  articleId: integer("article_id")
    .notNull()
    .references(() => fiqhArticles.id),
  dalilType: text("dalil_type").notNull(), // "ayah" | "hadith"
  ayahId: integer("ayah_id").references(() => ayahs.id),
  hadithId: integer("hadith_id").references(() => hadiths.id),
  explanation: text("explanation"),
  sortOrder: integer("sort_order").notNull().default(0),
});
