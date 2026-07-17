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

interface SurahMeta {
  name: string;
  name_translations: { ar: string; en: string; id: string };
  number_of_ayah: number;
  number_of_surah: number;
  place: string;
  type: string;
}

interface AyahData {
  chapter: number;
  verse: number;
  text: string;
}

// Juz mapping: juzNumber -> { startSurah, startAyah, endSurah, endAyah }
const JUZ_MAP: Record<number, { ss: number; sa: number; es: number; ea: number }> = {
  1: { ss: 1, sa: 1, es: 2, ea: 141 },
  2: { ss: 2, sa: 142, es: 2, ea: 252 },
  3: { ss: 2, sa: 253, es: 3, ea: 92 },
  4: { ss: 3, sa: 93, es: 4, ea: 23 },
  5: { ss: 4, sa: 24, es: 4, ea: 147 },
  6: { ss: 4, sa: 148, es: 5, ea: 81 },
  7: { ss: 5, sa: 82, es: 6, ea: 110 },
  8: { ss: 6, sa: 111, es: 7, ea: 87 },
  9: { ss: 7, sa: 88, es: 8, ea: 40 },
  10: { ss: 8, sa: 41, es: 9, ea: 92 },
  11: { ss: 9, sa: 93, es: 11, ea: 5 },
  12: { ss: 11, sa: 6, es: 12, ea: 52 },
  13: { ss: 12, sa: 53, es: 14, ea: 52 },
  14: { ss: 15, sa: 1, es: 16, ea: 128 },
  15: { ss: 17, sa: 1, es: 18, ea: 74 },
  16: { ss: 18, sa: 75, es: 20, ea: 135 },
  17: { ss: 21, sa: 1, es: 22, ea: 78 },
  18: { ss: 23, sa: 1, es: 25, ea: 20 },
  19: { ss: 25, sa: 21, es: 27, ea: 55 },
  20: { ss: 27, sa: 56, es: 29, ea: 45 },
  21: { ss: 29, sa: 46, es: 33, ea: 30 },
  22: { ss: 33, sa: 31, es: 36, ea: 27 },
  23: { ss: 36, sa: 28, es: 39, ea: 31 },
  24: { ss: 39, sa: 32, es: 41, ea: 46 },
  25: { ss: 41, sa: 47, es: 45, ea: 37 },
  26: { ss: 46, sa: 1, es: 51, ea: 30 },
  27: { ss: 51, sa: 31, es: 57, ea: 29 },
  28: { ss: 58, sa: 1, es: 66, ea: 12 },
  29: { ss: 67, sa: 1, es: 77, ea: 50 },
  30: { ss: 78, sa: 1, es: 114, ea: 6 },
};

function getJuzNumber(surahNumber: number, ayahNumber: number): number {
  for (let juz = 30; juz >= 1; juz--) {
    const j = JUZ_MAP[juz];
    if (
      surahNumber > j.ss ||
      (surahNumber === j.ss && ayahNumber >= j.sa)
    ) {
      return juz;
    }
  }
  return 1;
}

export async function seedQuran() {
  console.log("Seeding Quran data...");

  const surahMeta: SurahMeta[] = JSON.parse(
    fs.readFileSync(path.resolve("data/quran/quran.json"), "utf-8")
  );
  const arabicData: Record<string, AyahData[]> = JSON.parse(
    fs.readFileSync(path.resolve("data/quran/quran_arabic.json"), "utf-8")
  );
  const idData: Record<string, AyahData[]> = JSON.parse(
    fs.readFileSync(path.resolve("data/quran/quran_id.json"), "utf-8")
  );

  let translitData: Record<string, AyahData[]> | null = null;
  const translitPath = path.resolve("data/quran/quran_transliteration.json");
  if (fs.existsSync(translitPath)) {
    translitData = JSON.parse(fs.readFileSync(translitPath, "utf-8"));
  }

  // Use a transaction for performance
  const insertAll = sqlite.transaction(() => {
    // 1. Insert surahs
    console.log("  Inserting 114 surahs...");
    const surahIds: Record<number, number> = {};

    for (const s of surahMeta) {
      const result = db
        .insert(schema.surahs)
        .values({
          surahNumber: s.number_of_surah,
          nameArabic: s.name_translations.ar,
          nameLatin: s.name,
          nameTranslation: s.name_translations.id,
          revelationType: s.place === "Mecca" ? "meccan" : "medinan",
          totalAyahs: s.number_of_ayah,
          order: s.number_of_surah, // Using surah number as order for now
        })
        .returning()
        .get();
      surahIds[s.number_of_surah] = result.id;
    }

    // 2. Insert ayahs and translations
    console.log("  Inserting ayahs and translations...");
    let totalAyahs = 0;

    for (const surahNum of Object.keys(arabicData)) {
      const surahArabic = arabicData[surahNum];
      const surahId = surahIds[parseInt(surahNum)];

      for (const ayah of surahArabic) {
        const juzNumber = getJuzNumber(ayah.chapter, ayah.verse);
        const ayahKey = `${ayah.chapter}:${ayah.verse}`;

        // Get transliteration if available
        let transliteration: string | undefined;
        if (translitData && translitData[surahNum]) {
          const tl = translitData[surahNum].find((t) => t.verse === ayah.verse);
          if (tl) transliteration = tl.text;
        }

        const insertedAyah = db
          .insert(schema.ayahs)
          .values({
            surahId,
            ayahNumber: ayah.verse,
            ayahKey,
            textArabic: ayah.text,
            textTransliteration: transliteration ?? null,
            juzNumber,
            pageNumber: null,
          })
          .returning()
          .get();

        // Insert Indonesian translation
        const idTranslations = idData[surahNum];
        if (idTranslations) {
          const idTrans = idTranslations.find((t) => t.verse === ayah.verse);
          if (idTrans) {
            db.insert(schema.ayahTranslations)
              .values({
                ayahId: insertedAyah.id,
                languageCode: "id",
                translatorName: "Kemenag RI",
                text: idTrans.text,
              })
              .run();
          }
        }

        totalAyahs++;
      }
    }

    console.log(`  Inserted ${totalAyahs} ayahs with translations.`);

    // 3. Insert juz data
    console.log("  Inserting 30 juz...");
    for (let juzNum = 1; juzNum <= 30; juzNum++) {
      const j = JUZ_MAP[juzNum];
      db.insert(schema.juz)
        .values({
          juzNumber: juzNum,
          startSurahId: surahIds[j.ss],
          startAyahNumber: j.sa,
          endSurahId: surahIds[j.es],
          endAyahNumber: j.ea,
        })
        .run();
    }
  });

  insertAll();
  console.log("Quran seeding complete!");
}
