import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookBySlug, getChaptersByBook } from "@/lib/hadith/queries";
import { Card, CardContent } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ bookSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { bookSlug } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) return { title: "Kitab tidak ditemukan" };
  return {
    title: book.nameLatin,
    description: `Daftar bab dalam ${book.nameLatin} — ${book.totalHadiths} hadits`,
  };
}

export default async function BookChaptersPage({ params }: PageProps) {
  const { bookSlug } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) notFound();

  const chapters = await getChaptersByBook(book.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/hadith" className="hover:text-primary transition-colors">
          Hadits
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{book.nameLatin}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 text-center">
        <p className="font-arabic text-2xl text-primary mb-2">
          {book.nameArabic}
        </p>
        <h1 className="text-2xl font-bold font-heading text-foreground">
          {book.nameLatin}
        </h1>
        <p className="text-muted-foreground mt-1">{book.authorLatin}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {book.totalHadiths.toLocaleString()} hadits &middot; {chapters.length} bab
        </p>
      </div>

      {/* Chapter List */}
      <div className="space-y-2">
        {chapters.map((chapter) => (
          <Link
            key={chapter.id}
            href={`/hadith/${bookSlug}/${chapter.chapterNumber}`}
          >
            <Card className="group transition-all hover:shadow-sm hover:border-primary/20">
              <CardContent className="flex items-center gap-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-semibold">
                  {chapter.chapterNumber}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">
                    {chapter.nameLatin}
                  </h3>
                  {chapter.nameArabic && (
                    <p className="font-arabic text-sm text-muted-foreground truncate">
                      {chapter.nameArabic}
                    </p>
                  )}
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
