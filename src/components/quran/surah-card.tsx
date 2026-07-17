import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SurahCardProps {
  surahNumber: number;
  nameArabic: string;
  nameLatin: string;
  nameTranslation: string;
  totalAyahs: number;
  revelationType: string;
}

export function SurahCard({
  surahNumber,
  nameArabic,
  nameLatin,
  nameTranslation,
  totalAyahs,
  revelationType,
}: SurahCardProps) {
  return (
    <Link href={`/quran/surah/${surahNumber}`}>
      <Card className="group h-full transition-all hover:shadow-md hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-0.5">
        <CardContent className="flex items-center gap-4 py-4">
          {/* Number — diamond shape */}
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
            <div className="absolute inset-0 rotate-45 rounded-sm bg-primary/10 group-hover:bg-primary/15 transition-colors" />
            <span className="relative text-primary font-semibold text-sm">{surahNumber}</span>
          </div>

          {/* Latin info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">
              {nameLatin}
            </h3>
            <p className="text-xs text-muted-foreground">
              {nameTranslation} &middot; {totalAyahs} ayat
            </p>
          </div>

          {/* Arabic name + badge */}
          <div className="text-right shrink-0">
            <p className="font-arabic text-lg text-primary leading-tight">
              {nameArabic}
            </p>
            <Badge
              variant="secondary"
              className="mt-1 text-[10px] px-1.5 py-0"
            >
              {revelationType === "meccan" ? "Makkiyah" : "Madaniyah"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
