import { seedQuran } from "./seed-quran";
import { seedHadith } from "./seed-hadith";
import { seedFiqh } from "./seed-fiqh";

async function main() {
  console.log("=== Deensafira Database Seeding ===\n");

  const start = Date.now();

  await seedQuran();
  console.log();

  await seedHadith();
  console.log();

  await seedFiqh();
  console.log();

  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`=== Seeding complete in ${elapsed}s ===`);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
