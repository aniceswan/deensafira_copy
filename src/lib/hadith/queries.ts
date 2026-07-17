import { db } from "@/db";
import { hadithBooks, hadithChapters, hadiths, hadithTranslations } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getAllBooks() {
  return db.select().from(hadithBooks).orderBy(asc(hadithBooks.id));
}

export async function getBookBySlug(slug: string) {
  const results = await db.select().from(hadithBooks).where(eq(hadithBooks.slug, slug));
  return results[0] ?? null;
}

export async function getChaptersByBook(bookId: number) {
  return db
    .select()
    .from(hadithChapters)
    .where(eq(hadithChapters.bookId, bookId))
    .orderBy(asc(hadithChapters.chapterNumber));
}

export async function getHadithsByChapter(chapterId: number) {
  return db
    .select({
      id: hadiths.id,
      hadithNumber: hadiths.hadithNumber,
      textArabic: hadiths.textArabic,
      grading: hadiths.grading,
      translation: hadithTranslations.text,
      languageCode: hadithTranslations.languageCode,
    })
    .from(hadiths)
    .leftJoin(hadithTranslations, eq(hadiths.id, hadithTranslations.hadithId))
    .where(eq(hadiths.chapterId, chapterId))
    .orderBy(asc(hadiths.hadithNumber));
}

export async function getChapterByBookAndNumber(bookId: number, chapterNumber: number) {
  return db
    .select()
    .from(hadithChapters)
    .where(eq(hadithChapters.bookId, bookId))
    .orderBy(asc(hadithChapters.chapterNumber))
    .then((chapters) => chapters.find((c) => c.chapterNumber === chapterNumber));
}
