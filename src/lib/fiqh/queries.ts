import { db } from "@/db";
import {
  fiqhCategories,
  fiqhSubcategories,
  fiqhArticles,
  fiqhDalil,
  ayahs,
  ayahTranslations,
  hadiths,
  hadithTranslations,
  hadithBooks,
  surahs,
} from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getAllCategories() {
  return db
    .select()
    .from(fiqhCategories)
    .orderBy(asc(fiqhCategories.sortOrder));
}

export async function getCategoryBySlug(slug: string) {
  const results = await db
    .select()
    .from(fiqhCategories)
    .where(eq(fiqhCategories.slug, slug));
  return results[0] ?? null;
}

export async function getSubcategoriesWithArticles(categoryId: number) {
  const subs = await db
    .select()
    .from(fiqhSubcategories)
    .where(eq(fiqhSubcategories.categoryId, categoryId))
    .orderBy(asc(fiqhSubcategories.sortOrder));

  const result = [];
  for (const sub of subs) {
    const articles = await db
      .select()
      .from(fiqhArticles)
      .where(eq(fiqhArticles.subcategoryId, sub.id))
      .orderBy(asc(fiqhArticles.sortOrder));
    result.push({ ...sub, articles });
  }
  return result;
}

export async function getArticleBySlug(categorySlug: string, articleSlug: string) {
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return null;

  const subs = await db
    .select()
    .from(fiqhSubcategories)
    .where(eq(fiqhSubcategories.categoryId, category.id));

  for (const sub of subs) {
    const articles = await db
      .select()
      .from(fiqhArticles)
      .where(eq(fiqhArticles.subcategoryId, sub.id))
      .orderBy(asc(fiqhArticles.sortOrder));

    const article = articles.find((a) => a.slug === articleSlug);

    if (article) {
      return { article, subcategory: sub, category };
    }
  }
  return null;
}

export interface DalilWithSource {
  id: number;
  dalilType: string;
  explanation: string | null;
  sortOrder: number;
  // Ayah source
  ayahKey?: string;
  ayahArabic?: string;
  ayahTranslation?: string;
  surahNameLatin?: string;
  surahNumber?: number;
  // Hadith source
  hadithNumber?: number;
  hadithArabic?: string;
  hadithTranslation?: string;
  hadithBookSlug?: string;
  hadithBookName?: string;
}

export async function getDalilByArticle(articleId: number): Promise<DalilWithSource[]> {
  const dalilList = await db
    .select()
    .from(fiqhDalil)
    .where(eq(fiqhDalil.articleId, articleId))
    .orderBy(asc(fiqhDalil.sortOrder));

  const result: DalilWithSource[] = [];

  for (const d of dalilList) {
    if (d.dalilType === "ayah" && d.ayahId) {
      const ayahRows = await db.select().from(ayahs).where(eq(ayahs.id, d.ayahId));
      const ayah = ayahRows[0];
      if (!ayah) continue;

      const translationRows = await db
        .select()
        .from(ayahTranslations)
        .where(eq(ayahTranslations.ayahId, ayah.id));
      const translation = translationRows[0];

      const surahRows = await db
        .select()
        .from(surahs)
        .where(eq(surahs.id, ayah.surahId));
      const surah = surahRows[0];

      result.push({
        id: d.id,
        dalilType: "ayah",
        explanation: d.explanation,
        sortOrder: d.sortOrder,
        ayahKey: ayah.ayahKey,
        ayahArabic: ayah.textArabic,
        ayahTranslation: translation?.text,
        surahNameLatin: surah?.nameLatin,
        surahNumber: surah?.surahNumber,
      });
    } else if (d.dalilType === "hadith" && d.hadithId) {
      const hadithRows = await db
        .select()
        .from(hadiths)
        .where(eq(hadiths.id, d.hadithId));
      const hadith = hadithRows[0];
      if (!hadith) continue;

      const translationRows = await db
        .select()
        .from(hadithTranslations)
        .where(eq(hadithTranslations.hadithId, hadith.id));
      const translation = translationRows[0];

      const bookRows = await db
        .select()
        .from(hadithBooks)
        .where(eq(hadithBooks.id, hadith.bookId));
      const book = bookRows[0];

      result.push({
        id: d.id,
        dalilType: "hadith",
        explanation: d.explanation,
        sortOrder: d.sortOrder,
        hadithNumber: hadith.hadithNumber,
        hadithArabic: hadith.textArabic,
        hadithTranslation: translation?.text,
        hadithBookSlug: book?.slug,
        hadithBookName: book?.nameLatin,
      });
    }
  }

  return result;
}
