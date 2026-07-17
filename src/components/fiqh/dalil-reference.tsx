"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { DalilWithSource } from "@/lib/fiqh/queries";

interface DalilReferenceProps {
  dalil: DalilWithSource;
}

export function DalilReference({ dalil }: DalilReferenceProps) {
  const [expanded, setExpanded] = useState(false);

  const isAyah = dalil.dalilType === "ayah";
  const sourceLabel = isAyah
    ? `QS. ${dalil.surahNameLatin}: ${dalil.ayahKey?.split(":")[1]}`
    : `${dalil.hadithBookName} #${dalil.hadithNumber}`;

  const sourceLink = isAyah
    ? `/quran/surah/${dalil.surahNumber}#ayah-${dalil.ayahKey?.split(":")[1]}`
    : `/hadith/${dalil.hadithBookSlug}`;

  return (
    <Card className="border-primary/15 bg-primary/[0.03] overflow-hidden">
      <CardContent className="py-3 px-4">
        {/* Header — clickable to expand */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 w-full text-left cursor-pointer"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Tutup" : "Lihat"} dalil ${sourceLabel}`}
        >
          <Badge
            variant="secondary"
            className={`text-[10px] shrink-0 ${
              isAyah
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
            }`}
          >
            {isAyah ? "Al-Quran" : "Hadits"}
          </Badge>
          <span className="text-sm font-medium text-foreground flex-1">
            {sourceLabel}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 text-muted-foreground transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Explanation */}
        {dalil.explanation && (
          <p className="text-xs text-muted-foreground mt-1 ml-0">
            {dalil.explanation}
          </p>
        )}

        {/* Expanded content */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-primary/10">
            {/* Arabic text */}
            <p className="arabic-text-sm text-foreground mb-2" lang="ar" dir="rtl">
              {isAyah ? dalil.ayahArabic : dalil.hadithArabic}
            </p>

            {/* Translation */}
            {(isAyah ? dalil.ayahTranslation : dalil.hadithTranslation) && (
              <p className="text-sm text-foreground/80 leading-relaxed mb-3">
                {isAyah ? dalil.ayahTranslation : dalil.hadithTranslation}
              </p>
            )}

            {/* Link to source */}
            <Link
              href={sourceLink}
              className="text-xs text-primary hover:underline font-medium"
            >
              Lihat sumber lengkap &rarr;
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
