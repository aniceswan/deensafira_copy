import Database from "better-sqlite3";
import { createClient } from "@libsql/client";
import path from "path";

const localDb = new Database(path.resolve(process.cwd(), "deensafira.db"));
localDb.pragma("journal_mode = WAL");

const turso = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const TABLES = [
  "surahs",
  "ayahs",
  "ayah_translations",
  "juz",
  "hadith_books",
  "hadith_chapters",
  "hadiths",
  "hadith_translations",
  "fiqh_categories",
  "fiqh_subcategories",
  "fiqh_articles",
  "fiqh_dalil",
];

async function migrateTable(tableName: string) {
  const rows = localDb.prepare(`SELECT * FROM ${tableName}`).all() as Record<string, unknown>[];
  if (rows.length === 0) {
    console.log(`  ${tableName}: 0 rows, skipping`);
    return;
  }

  const columns = Object.keys(rows[0]);
  const placeholders = columns.map(() => "?").join(", ");
  const quotedColumns = columns.map((c) => `"${c}"`).join(", ");
  const insertSql = `INSERT INTO "${tableName}" (${quotedColumns}) VALUES (${placeholders})`;

  // Batch in chunks of 50
  const batchSize = 50;
  let inserted = 0;

  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    await turso.batch(
      batch.map((row) => ({
        sql: insertSql,
        args: columns.map((col) => {
          const val = row[col];
          if (val === null || val === undefined) return null;
          return val as string | number;
        }),
      }))
    );
    inserted += batch.length;
    if (inserted % 500 === 0 || inserted === rows.length) {
      process.stdout.write(`\r  ${tableName}: ${inserted}/${rows.length}`);
    }
  }
  console.log(`\r  ${tableName}: ${rows.length} rows ✓`);
}

async function main() {
  console.log("Migrating data from local SQLite to Turso...\n");

  for (const table of TABLES) {
    await migrateTable(table);
  }

  console.log("\nMigration complete!");
  localDb.close();
}

main().catch(console.error);
