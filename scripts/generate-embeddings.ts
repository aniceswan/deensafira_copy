import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { google } from "@ai-sdk/google";
import { embedMany } from "ai";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
const db = drizzle(client, { schema });

const embeddingModel = google.textEmbeddingModel("gemini-embedding-001");

const insertStmt = sqlite.prepare(
  `INSERT OR REPLACE INTO embeddings (source_type, source_id, chunk_index, chunk_text, embedding, metadata, created_at)
   VALUES (?, ?, ?, ?, ?, ?, ?)`
);

// Check if embedding already exists for a given source
const checkStmt = sqlite.prepare(
  `SELECT 1 FROM embeddings WHERE source_type = ? AND source_id = ? LIMIT 1`
);

// Free tier: 100 requests/min. Use small batches + 13s delay to stay under limit.
async function batchEmbedAndSave(
  sourceType: string,
  items: Array<{ text: string; sourceId: number; metadata: Record<string, unknown> }>,
) {
  const batchSize = 50;
  let embedded = 0;
  const now = new Date().toISOString();

  // Filter out already-embedded items
  const toEmbed = items.filter((item) => !checkStmt.get(sourceType, item.sourceId));

  if (toEmbed.length === 0) {
    console.log(`  All ${items.length} already embedded, skipping`);
    return;
  }

  console.log(`  ${items.length - toEmbed.length} already done, ${toEmbed.length} remaining`);

  for (let i = 0; i < toEmbed.length; i += batchSize) {
    const batch = toEmbed.slice(i, i + batchSize);

    // Retry with backoff on any error
    let retries = 0;
    let embeddings: number[][] | null = null;
    while (!embeddings) {
      try {
        const result = await embedMany({
          model: embeddingModel,
          values: batch.map((b) => b.text),
        });
        embeddings = result.embeddings;
      } catch (err: unknown) {
        retries++;
        const errMsg = err instanceof Error ? err.message.slice(0, 200) : String(err).slice(0, 200);
        if (retries > 60) { console.error(`\nFatal after ${retries} retries: ${errMsg}`); throw err; }
        const waitSec = Math.min(30 + retries * 15, 300);
        process.stdout.write(`\n  [${errMsg.slice(0,80)}] waiting ${waitSec}s (retry ${retries})...`);
        await new Promise((r) => setTimeout(r, waitSec * 1000));
      }
    }

    // Save to DB immediately
    const saveBatch = sqlite.transaction(() => {
      for (let j = 0; j < embeddings.length; j++) {
        insertStmt.run(
          sourceType,
          batch[j].sourceId,
          0,
          batch[j].text,
          JSON.stringify(embeddings[j]),
          JSON.stringify(batch[j].metadata),
          now,
        );
      }
    });
    saveBatch();

    embedded += batch.length;
    process.stdout.write(`\r  Embedded ${embedded}/${toEmbed.length}`);

    // Wait between batches to respect rate limit
    if (i + batchSize < toEmbed.length) {
      await new Promise((r) => setTimeout(r, 13000));
    }
  }
  console.log();
}

async function embedQuranAyahs() {
  console.log("Embedding Quran ayahs...");

  const ayahList = db
    .select({
      id: schema.ayahs.id,
      ayahKey: schema.ayahs.ayahKey,
      textArabic: schema.ayahs.textArabic,
      surahId: schema.ayahs.surahId,
    })
    .from(schema.ayahs)
    .all();

  const items: Array<{ text: string; sourceId: number; metadata: Record<string, unknown> }> = [];

  for (const ayah of ayahList) {
    const surah = db
      .select()
      .from(schema.surahs)
      .where(eq(schema.surahs.id, ayah.surahId))
      .get();

    const translation = db
      .select()
      .from(schema.ayahTranslations)
      .where(eq(schema.ayahTranslations.ayahId, ayah.id))
      .get();

    const chunkText = `${surah?.nameLatin} ayat ${ayah.ayahKey.split(":")[1]}: ${ayah.textArabic}${
      translation ? ` | Terjemahan: ${translation.text}` : ""
    }`;

    items.push({
      text: chunkText,
      sourceId: ayah.id,
      metadata: {
        ayahKey: ayah.ayahKey,
        surahName: surah?.nameLatin,
        surahNumber: surah?.surahNumber,
      },
    });
  }

  await batchEmbedAndSave("ayah", items);
  console.log(`  Total: ${items.length} ayah embeddings`);
}

async function embedHadiths() {
  console.log("Embedding Hadiths...");

  const hadithList = db
    .select({
      id: schema.hadiths.id,
      hadithNumber: schema.hadiths.hadithNumber,
      textArabic: schema.hadiths.textArabic,
      bookId: schema.hadiths.bookId,
    })
    .from(schema.hadiths)
    .all();

  const items: Array<{ text: string; sourceId: number; metadata: Record<string, unknown> }> = [];

  for (const hadith of hadithList) {
    const book = db
      .select()
      .from(schema.hadithBooks)
      .where(eq(schema.hadithBooks.id, hadith.bookId))
      .get();

    const translation = db
      .select()
      .from(schema.hadithTranslations)
      .where(eq(schema.hadithTranslations.hadithId, hadith.id))
      .get();

    const chunkText = `${book?.nameLatin} hadits #${hadith.hadithNumber}: ${hadith.textArabic}${
      translation ? ` | ${translation.text}` : ""
    }`;

    items.push({
      text: chunkText.slice(0, 2000),
      sourceId: hadith.id,
      metadata: {
        hadithNumber: hadith.hadithNumber,
        bookName: book?.nameLatin,
        bookSlug: book?.slug,
      },
    });
  }

  await batchEmbedAndSave("hadith", items);
  console.log(`  Total: ${items.length} hadith embeddings`);
}

async function embedFiqhArticles() {
  console.log("Embedding Fiqh articles...");

  const articles = db.select().from(schema.fiqhArticles).all();
  const items: Array<{ text: string; sourceId: number; metadata: Record<string, unknown> }> = [];

  for (const article of articles) {
    const sub = db
      .select()
      .from(schema.fiqhSubcategories)
      .where(eq(schema.fiqhSubcategories.id, article.subcategoryId))
      .get();

    const cat = sub
      ? db
          .select()
          .from(schema.fiqhCategories)
          .where(eq(schema.fiqhCategories.id, sub.categoryId))
          .get()
      : null;

    const chunkText = `Fiqh ${cat?.name ?? ""} > ${article.title}: ${article.content}`;

    items.push({
      text: chunkText.slice(0, 2000),
      sourceId: article.id,
      metadata: {
        title: article.title,
        categoryName: cat?.name,
        categorySlug: cat?.slug,
        articleSlug: article.slug,
      },
    });
  }

  if (items.length === 0) {
    console.log("  No fiqh articles to embed");
    return;
  }

  await batchEmbedAndSave("fiqh_article", items);
  console.log(`  Total: ${items.length} fiqh article embeddings`);
}

async function main() {
  console.log("=== Generating Embeddings ===\n");

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    console.error(
      "Error: GOOGLE_GENERATIVE_AI_API_KEY not set in environment.\n" +
        "Get a free API key at https://aistudio.google.com/\n" +
        "Then set it in .env.local"
    );
    process.exit(1);
  }

  const start = Date.now();

  await embedQuranAyahs();
  await embedHadiths();
  await embedFiqhArticles();

  const total = sqlite.prepare("SELECT COUNT(*) as cnt FROM embeddings").get() as { cnt: number };
  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`\n=== Done! ${total.cnt} total embeddings in ${elapsed}s ===`);
}

main().catch((err) => {
  console.error("Embedding generation failed:", err);
  process.exit(1);
});
