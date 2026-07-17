import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurahByNumber, getAyahsBySurah } from "@/lib/quran/queries";
import { AyahDisplay } from "@/components/quran/ayah-display";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { IslamicDivider, StarOctagon, ArabesqueCorner } from "@/components/ui/islamic-patterns";

interface PageProps {
  params: Promise<{ surahNumber: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { surahNumber } = await params;
  const surah = await getSurahByNumber(parseInt(surahNumber));
  if (!surah) return { title: "Surah tidak ditemukan" };
  return {
    title: `${surah.nameLatin} (${surah.nameArabic})`,
    description: `Baca Surah ${surah.nameLatin} — ${surah.nameTranslation} — ${surah.totalAyahs} ayat`,
  };
}

export default async function SurahPage({ params }: PageProps) {
  const { surahNumber: surahNumberStr } = await params;
  const surahNumber = parseInt(surahNumberStr);

  if (isNaN(surahNumber) || surahNumber < 1 || surahNumber > 114) {
    notFound();
  }

  const surah = await getSurahByNumber(surahNumber);
  if (!surah) notFound();

  const ayahList = await getAyahsBySurah(surah.id);

  const prevSurah = surahNumber > 1 ? surahNumber - 1 : null;
  const nextSurah = surahNumber < 114 ? surahNumber + 1 : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/quran" className="hover:text-primary transition-colors">
          Al-Quran
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{surah.nameLatin}</span>
      </nav>

      {/* Surah Header */}
      <Card className="relative mb-8 overflow-hidden border-primary/20 surah-header-gradient">
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 text-primary">
          <ArabesqueCorner />
        </div>
        <div className="absolute top-0 right-0 text-primary">
          <ArabesqueCorner flip />
        </div>

        <CardContent className="relative py-8 text-center">
          <StarOctagon className="text-gold mx-auto mb-3" size={28} />

          <h1 className="font-arabic text-3xl text-primary mb-2">
            {surah.nameArabic}
          </h1>
          <h2 className="text-xl font-bold font-heading text-foreground">
            {surah.nameLatin}
          </h2>
          <p className="text-muted-foreground mt-1">{surah.nameTranslation}</p>
          <div className="flex items-center justify-center gap-3 mt-3">
            <Badge variant="secondary">
              {surah.revelationType === "meccan" ? "Makkiyah" : "Madaniyah"}
            </Badge>
            <Badge variant="secondary">{surah.totalAyahs} Ayat</Badge>
            <Badge variant="secondary">Surah ke-{surah.surahNumber}</Badge>
          </div>

          {/* Bismillah (except for Surah At-Tawbah) */}
          {surahNumber !== 9 && (
            <>
              <IslamicDivider className="my-5 max-w-[200px] mx-auto" />
              <p className="bismillah text-primary">
                بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {/* Ayah List */}
      <div className="space-y-2">
        {ayahList.map((ayah) => (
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

      {/* Navigation */}
      <div className="flex items-center justify-between gap-2 mt-8 pt-6 border-t flex-wrap sm:flex-nowrap">
        {prevSurah ? (
          <Link href={`/quran/surah/${prevSurah}`} className={buttonVariants({ variant: "outline" })}>
            &larr; Surah {prevSurah}
          </Link>
        ) : (
          <div />
        )}
        <Link href="/quran" className={buttonVariants({ variant: "outline" })}>
          Daftar Surah
        </Link>
        {nextSurah ? (
          <Link href={`/quran/surah/${nextSurah}`} className={buttonVariants({ variant: "outline" })}>
            Surah {nextSurah} &rarr;
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
