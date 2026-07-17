import { sqliteTable, text, integer, uniqueIndex } from "drizzle-orm/sqlite-core";

export const hadithBooks = sqliteTable("hadith_books", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  nameArabic: text("name_arabic").notNull(),
  nameLatin: text("name_latin").notNull(),
  authorArabic: text("author_arabic"),
  authorLatin: text("author_latin"),
  totalHadiths: integer("total_hadiths").notNull(),
  description: text("description"),
});

export const hadithChapters = sqliteTable(
  "hadith_chapters",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    bookId: integer("book_id")
      .notNull()
      .references(() => hadithBooks.id),
    chapterNumber: integer("chapter_number").notNull(),
    nameArabic: text("name_arabic"),
    nameLatin: text("name_latin").notNull(),
  },
  (table) => [
    uniqueIndex("idx_chapter_book_number").on(
      table.bookId,
      table.chapterNumber
    ),
  ]
);

export const hadiths = sqliteTable(
  "hadiths",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    bookId: integer("book_id")
      .notNull()
      .references(() => hadithBooks.id),
    chapterId: integer("chapter_id").references(() => hadithChapters.id),
    hadithNumber: integer("hadith_number").notNull(),
    textArabic: text("text_arabic").notNull(),
    narratorChain: text("narrator_chain"),
    grading: text("grading"), // "sahih" | "hasan" | "daif"
    gradedBy: text("graded_by"),
  },
  (table) => [
    uniqueIndex("idx_hadith_book_number").on(
      table.bookId,
      table.hadithNumber
    ),
  ]
);

export const hadithTranslations = sqliteTable(
  "hadith_translations",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    hadithId: integer("hadith_id")
      .notNull()
      .references(() => hadiths.id),
    languageCode: text("language_code").notNull().default("id"),
    translatorName: text("translator_name"),
    text: text("text").notNull(),
  },
  (table) => [
    uniqueIndex("idx_hadith_trans_lang").on(
      table.hadithId,
      table.languageCode
    ),
  ]
);
