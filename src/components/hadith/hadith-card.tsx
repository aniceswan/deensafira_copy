import { Badge } from "@/components/ui/badge";

interface HadithCardProps {
  hadithNumber: number;
  textArabic: string;
  translation: string | null;
  grading: string | null;
  bookSlug: string;
}

function gradingColor(grading: string | null) {
  switch (grading) {
    case "sahih":
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300";
    case "hasan":
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    case "daif":
      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
    default:
      return "";
  }
}

export function HadithCard({
  hadithNumber,
  textArabic,
  translation,
  grading,
}: HadithCardProps) {
  return (
    <div
      id={`hadith-${hadithNumber}`}
      className="rounded-xl border border-transparent hover:border-primary/10 hover:bg-primary/[0.02] px-4 py-6 transition-colors"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium px-2">
          #{hadithNumber}
        </span>
        {grading && (
          <Badge className={`text-[10px] px-1.5 py-0 ${gradingColor(grading)}`}>
            {grading.charAt(0).toUpperCase() + grading.slice(1)}
          </Badge>
        )}
      </div>

      {/* Arabic text */}
      <p className="arabic-text text-foreground mb-4 leading-loose" lang="ar" dir="rtl">
        {textArabic}
      </p>

      {/* Translation */}
      {translation && (
        <p className="text-sm text-foreground/80 leading-relaxed">
          {translation}
        </p>
      )}
    </div>
  );
}
