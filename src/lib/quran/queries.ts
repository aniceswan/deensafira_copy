import { db } from "@/db";
import { surahs, ayahs, ayahTranslations, juz } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getAllSurahs() {
  return db.select().from(surahs).orderBy(asc(surahs.surahNumber));
}

export async function getSurahByNumber(surahNumber: number) {
  const results = await db
    .select()
    .from(surahs)
    .where(eq(surahs.surahNumber, surahNumber));
  return results[0] ?? null;
}

export async function getAyahsBySurah(surahId: number) {
  const result = await db
    .select({
      id: ayahs.id,
      ayahNumber: ayahs.ayahNumber,
      ayahKey: ayahs.ayahKey,
      textArabic: ayahs.textArabic,
      textTransliteration: ayahs.textTransliteration,
      juzNumber: ayahs.juzNumber,
      translation: ayahTranslations.text,
      translatorName: ayahTranslations.translatorName,
    })
    .from(ayahs)
    .leftJoin(ayahTranslations, eq(ayahs.id, ayahTranslations.ayahId))
    .where(eq(ayahs.surahId, surahId))
    .orderBy(asc(ayahs.ayahNumber));

  return result;
}

export async function getAyahsByJuz(juzNumber: number) {
  const juzResults = await db
    .select()
    .from(juz)
    .where(eq(juz.juzNumber, juzNumber));
  const juzData = juzResults[0] ?? null;

  if (!juzData) return { juz: null, ayahs: [] };

  const result = await db
    .select({
      id: ayahs.id,
      surahId: ayahs.surahId,
      ayahNumber: ayahs.ayahNumber,
      ayahKey: ayahs.ayahKey,
      textArabic: ayahs.textArabic,
      textTransliteration: ayahs.textTransliteration,
      juzNumber: ayahs.juzNumber,
      translation: ayahTranslations.text,
      surahNumber: surahs.surahNumber,
      surahNameLatin: surahs.nameLatin,
      surahNameArabic: surahs.nameArabic,
    })
    .from(ayahs)
    .leftJoin(ayahTranslations, eq(ayahs.id, ayahTranslations.ayahId))
    .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
    .where(eq(ayahs.juzNumber, juzNumber))
    .orderBy(asc(surahs.surahNumber), asc(ayahs.ayahNumber));

  return { juz: juzData, ayahs: result };
}

export async function getAllJuz() {
  return db
    .select({
      id: juz.id,
      juzNumber: juz.juzNumber,
      startAyahNumber: juz.startAyahNumber,
      endAyahNumber: juz.endAyahNumber,
      startSurahName: surahs.nameLatin,
    })
    .from(juz)
    .leftJoin(surahs, eq(juz.startSurahId, surahs.id))
    .orderBy(asc(juz.juzNumber));
}
