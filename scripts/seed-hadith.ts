import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "../src/db/schema";
import path from "path";
import fs from "fs";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
const db = drizzle(client, { schema });

interface BookData {
  id: number;
  metadata: {
    id: number;
    length: number;
    arabic: { title: string; author: string; introduction: string };
    english: { title: string; author: string; introduction: string };
  };
  chapters: Array<{
    id: number;
    bookId: number;
    arabic: string;
    english: string;
  }>;
  hadiths: Array<{
    id: number;
    idInBook: number;
    chapterId: number;
    bookId: number;
    arabic: string;
    english: { narrator: string; text: string };
  }>;
}

const BOOKS_TO_SEED = [
  { file: "bukhari.json", slug: "bukhari" },
  { file: "muslim.json", slug: "muslim" },
  { file: "nawawi40.json", slug: "nawawi40" },
];

export async function seedHadith() {
  console.log("Seeding Hadith data...");

  const insertAll = sqlite.transaction(() => {
    for (const bookInfo of BOOKS_TO_SEED) {
      const filePath = path.resolve(`data/hadith/${bookInfo.file}`);
      if (!fs.existsSync(filePath)) {
        console.log(`  Skipping ${bookInfo.file} (file not found)`);
        continue;
      }

      const data: BookData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      console.log(`  Processing ${data.metadata.english.title}...`);

      // Insert book
      const book = db
        .insert(schema.hadithBooks)
        .values({
          slug: bookInfo.slug,
          nameArabic: data.metadata.arabic.title,
          nameLatin: data.metadata.english.title,
          authorArabic: data.metadata.arabic.author,
          authorLatin: data.metadata.english.author,
          totalHadiths: data.metadata.length,
          description: data.metadata.english.introduction || null,
        })
        .returning()
        .get();

      // Insert chapters
      const chapterIdMap: Record<number, number> = {};
      for (let i = 0; i < data.chapters.length; i++) {
        const ch = data.chapters[i];
        const chapter = db
          .insert(schema.hadithChapters)
          .values({
            bookId: book.id,
            chapterNumber: i + 1,
            nameArabic: ch.arabic || null,
            nameLatin: ch.english,
          })
          .returning()
          .get();
        chapterIdMap[ch.id] = chapter.id;
      }

      // Insert hadiths
      let hadithCount = 0;
      for (const h of data.hadiths) {
        const chapterId = chapterIdMap[h.chapterId] ?? null;

        const hadith = db
          .insert(schema.hadiths)
          .values({
            bookId: book.id,
            chapterId,
            hadithNumber: h.idInBook,
            textArabic: h.arabic,
            narratorChain: null,
            grading: bookInfo.slug === "nawawi40" ? "sahih" : "sahih",
            gradedBy: null,
          })
          .returning()
          .get();

        // Insert English translation (Indonesian not available in this dataset)
        const translationText = h.english.narrator
          ? `${h.english.narrator}\n\n${h.english.text}`
          : h.english.text;

        db.insert(schema.hadithTranslations)
          .values({
            hadithId: hadith.id,
            languageCode: "en",
            translatorName: null,
            text: translationText,
          })
          .run();

        hadithCount++;
      }

      console.log(
        `  Inserted ${hadithCount} hadiths, ${data.chapters.length} chapters for ${data.metadata.english.title}`
      );
    }
  });

  insertAll();
  console.log("Hadith seeding complete!");
}
