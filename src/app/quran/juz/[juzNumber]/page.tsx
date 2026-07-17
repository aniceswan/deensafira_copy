import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAyahsByJuz } from "@/lib/quran/queries";
import { AyahDisplay } from "@/components/quran/ayah-display";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PageProps {
  params: Promise<{ juzNumber: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { juzNumber } = await params;
  return {
    title: `Juz ${juzNumber}`,
    description: `Baca Al-Quran Juz ${juzNumber} lengkap dengan terjemahan`,
  };
}

export default async function JuzPage({ params }: PageProps) {
  const { juzNumber: juzStr } = await params;
  const juzNumber = parseInt(juzStr);

  if (isNaN(juzNumber) || juzNumber < 1 || juzNumber > 30) {
    notFound();
  }

  const { juz, ayahs: ayahList } = await getAyahsByJuz(juzNumber);
  if (!juz) notFound();

  // Group ayahs by surah for display
  const surahGroups: Record<
    number,
    {
      surahNumber: number;
      surahNameLatin: string;
      surahNameArabic: string;
      ayahs: typeof ayahList;
    }
  > = {};

  for (const ayah of ayahList) {
    if (!ayah.surahNumber) continue;
    if (!surahGroups[ayah.surahNumber]) {
      surahGroups[ayah.surahNumber] = {
        surahNumber: ayah.surahNumber,
        surahNameLatin: ayah.surahNameLatin ?? "",
        surahNameArabic: ayah.surahNameArabic ?? "",
        ayahs: [],
      };
    }
    surahGroups[ayah.surahNumber].ayahs.push(ayah);
  }

  const prevJuz = juzNumber > 1 ? juzNumber - 1 : null;
  const nextJuz = juzNumber < 30 ? juzNumber + 1 : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/quran" className="hover:text-primary transition-colors">
          Al-Quran
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Juz {juzNumber}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 text-center">
        <Badge variant="secondary" className="mb-2">
          Juz {juzNumber} dari 30
        </Badge>
        <h1 className="text-2xl font-bold font-heading text-foreground">
          Juz {juzNumber}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {ayahList.length} ayat
        </p>
      </div>

      {/* Ayahs grouped by surah */}
      {Object.values(surahGroups).map((group) => (
        <div key={group.surahNumber} className="mb-8">
          {/* Surah separator */}
          <div className="sticky top-16 z-10 bg-background/90 backdrop-blur-sm border-b py-3 mb-4">
            <Link
              href={`/quran/surah/${group.surahNumber}`}
              className="flex items-center justify-between hover:text-primary transition-colors"
            >
              <span className="font-semibold text-foreground">
                {group.surahNumber}. {group.surahNameLatin}
              </span>
              <span className="font-arabic text-lg text-primary">
                {group.surahNameArabic}
              </span>
            </Link>
          </div>

          <div className="space-y-2">
            {group.ayahs.map((ayah) => (
              <AyahDisplay
                key={ayah.id}
                ayahNumber={ayah.ayahNumber}
                ayahKey={ayah.ayahKey}
                textArabic={ayah.textArabic}
                textTransliteration={ayah.textTransliteration}
                translation={ayah.translation}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t">
        {prevJuz ? (
          <Link href={`/quran/juz/${prevJuz}`} className={buttonVariants({ variant: "outline" })}>
            &larr; Juz {prevJuz}
          </Link>
        ) : (
          <div />
        )}
        <Link href="/quran" className={buttonVariants({ variant: "outline" })}>
          Daftar Surah
        </Link>
        {nextJuz ? (
          <Link href={`/quran/juz/${nextJuz}`} className={buttonVariants({ variant: "outline" })}>
            Juz {nextJuz} &rarr;
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
