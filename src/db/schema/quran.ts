import { sqliteTable, text, integer, uniqueIndex } from "drizzle-orm/sqlite-core";

export const surahs = sqliteTable("surahs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  surahNumber: integer("surah_number").notNull().unique(),
  nameArabic: text("name_arabic").notNull(),
  nameLatin: text("name_latin").notNull(),
  nameTranslation: text("name_translation").notNull(),
  revelationType: text("revelation_type").notNull(), // "meccan" | "medinan"
  totalAyahs: integer("total_ayahs").notNull(),
  order: integer("order").notNull(), // revelation order
});

export const ayahs = sqliteTable(
  "ayahs",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    surahId: integer("surah_id")
      .notNull()
      .references(() => surahs.id),
    ayahNumber: integer("ayah_number").notNull(),
    ayahKey: text("ayah_key").notNull(), // "2:255"
    textArabic: text("text_arabic").notNull(),
    textTransliteration: text("text_transliteration"),
    juzNumber: integer("juz_number").notNull(),
    pageNumber: integer("page_number"),
  },
  (table) => [
    uniqueIndex("idx_ayah_surah_number").on(table.surahId, table.ayahNumber),
    uniqueIndex("idx_ayah_key").on(table.ayahKey),
  ]
);

export const ayahTranslations = sqliteTable(
  "ayah_translations",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    ayahId: integer("ayah_id")
      .notNull()
      .references(() => ayahs.id),
    languageCode: text("language_code").notNull().default("id"),
    translatorName: text("translator_name").notNull(),
    text: text("text").notNull(),
  },
  (table) => [
    uniqueIndex("idx_translation_ayah_lang").on(
      table.ayahId,
      table.languageCode,
      table.translatorName
    ),
  ]
);

export const juz = sqliteTable("juz", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  juzNumber: integer("juz_number").notNull().unique(),
  startSurahId: integer("start_surah_id").references(() => surahs.id),
  startAyahNumber: integer("start_ayah_number").notNull(),
  endSurahId: integer("end_surah_id").references(() => surahs.id),
  endAyahNumber: integer("end_ayah_number").notNull(),
});
