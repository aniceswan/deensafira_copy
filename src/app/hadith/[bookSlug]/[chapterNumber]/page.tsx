import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookBySlug, getChaptersByBook, getHadithsByChapter } from "@/lib/hadith/queries";
import { HadithCard } from "@/components/hadith/hadith-card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PageProps {
  params: Promise<{ bookSlug: string; chapterNumber: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { bookSlug, chapterNumber } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) return { title: "Kitab tidak ditemukan" };
  return {
    title: `${book.nameLatin} — Bab ${chapterNumber}`,
    description: `Baca hadits-hadits dalam bab ${chapterNumber} kitab ${book.nameLatin}`,
  };
}

export default async function ChapterHadithsPage({ params }: PageProps) {
  const { bookSlug, chapterNumber: chapterStr } = await params;
  const chapterNumber = parseInt(chapterStr);

  const book = await getBookBySlug(bookSlug);
  if (!book) notFound();

  const chapters = await getChaptersByBook(book.id);
  const chapter = chapters.find((c) => c.chapterNumber === chapterNumber);
  if (!chapter) notFound();

  const hadithList = await getHadithsByChapter(chapter.id);

  const chapterIdx = chapters.findIndex((c) => c.chapterNumber === chapterNumber);
  const prevChapter = chapterIdx > 0 ? chapters[chapterIdx - 1] : null;
  const nextChapter = chapterIdx < chapters.length - 1 ? chapters[chapterIdx + 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/hadith" className="hover:text-primary transition-colors">
          Hadits
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/hadith/${bookSlug}`} className="hover:text-primary transition-colors">
          {book.nameLatin}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Bab {chapterNumber}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 text-center">
        <Badge variant="secondary" className="mb-2">
          {book.nameLatin}
        </Badge>
        <h1 className="text-xl font-bold font-heading text-foreground">
          {chapter.nameLatin}
        </h1>
        {chapter.nameArabic && (
          <p className="font-arabic text-lg text-primary mt-1">
            {chapter.nameArabic}
          </p>
        )}
        <p className="text-sm text-muted-foreground mt-2">
          {hadithList.length} hadits
        </p>
      </div>

      {/* Hadith List */}
      <div className="space-y-2">
        {hadithList.map((hadith) => (
          <HadithCard
            key={hadith.id}
            hadithNumber={hadith.hadithNumber}
            textArabic={hadith.textArabic}
            translation={hadith.translation}
            grading={hadith.grading}
            bookSlug={bookSlug}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t">
        {prevChapter ? (
          <Link
            href={`/hadith/${bookSlug}/${prevChapter.chapterNumber}`}
            className={buttonVariants({ variant: "outline" })}
          >
            &larr; Bab {prevChapter.chapterNumber}
          </Link>
        ) : (
          <div />
        )}
        <Link href={`/hadith/${bookSlug}`} className={buttonVariants({ variant: "outline" })}>
          Daftar Bab
        </Link>
        {nextChapter ? (
          <Link
            href={`/hadith/${bookSlug}/${nextChapter.chapterNumber}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Bab {nextChapter.chapterNumber} &rarr;
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
