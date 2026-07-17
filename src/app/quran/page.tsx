import { Metadata } from "next";
import { getAllSurahs } from "@/lib/quran/queries";
import { SurahCard } from "@/components/quran/surah-card";
import { IslamicDivider } from "@/components/ui/islamic-patterns";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Al-Quran",
  description: "Baca Al-Quran lengkap 114 surah dengan terjemahan bahasa Indonesia",
};

export default async function QuranPage() {
  const surahList = await getAllSurahs();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading text-foreground">
          Al-Quran
        </h1>
        <p className="mt-2 text-muted-foreground">
          Baca Al-Quran lengkap dengan terjemahan bahasa Indonesia
        </p>
        <IslamicDivider className="mt-4 max-w-xs" />
      </div>

      {/* Quick nav: Juz */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">
          Baca per Juz
        </h2>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => (
            <Link
              key={juzNum}
              href={`/quran/juz/${juzNum}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              {juzNum}
            </Link>
          ))}
        </div>
      </div>

      {/* Surah List */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {surahList.map((surah) => (
          <SurahCard
            key={surah.id}
            surahNumber={surah.surahNumber}
            nameArabic={surah.nameArabic}
            nameLatin={surah.nameLatin}
            nameTranslation={surah.nameTranslation}
            totalAyahs={surah.totalAyahs}
            revelationType={surah.revelationType}
          />
        ))}
      </div>
    </div>
  );
}
