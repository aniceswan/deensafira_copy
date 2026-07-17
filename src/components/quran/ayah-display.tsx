interface AyahDisplayProps {
  ayahNumber: number;
  ayahKey: string;
  textArabic: string;
  textTransliteration: string | null;
  translation: string | null;
  showTransliteration?: boolean;
}

export function AyahDisplay({
  ayahNumber,
  ayahKey,
  textArabic,
  textTransliteration,
  translation,
  showTransliteration = false,
}: AyahDisplayProps) {
  return (
    <div
      id={`ayah-${ayahNumber}`}
      className="group rounded-xl border border-transparent hover:border-primary/10 hover:bg-primary/[0.02] px-4 py-6 transition-colors"
    >
      {/* Ayah number badge */}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium">
          {ayahNumber}
        </span>
        <span className="text-[11px] text-muted-foreground">{ayahKey}</span>
      </div>

      {/* Arabic text */}
      <p className="arabic-text text-foreground mb-4" lang="ar" dir="rtl">{textArabic}</p>

      {/* Transliteration */}
      {showTransliteration && textTransliteration && (
        <p className="text-sm text-muted-foreground italic mb-3 leading-relaxed">
          {textTransliteration}
        </p>
      )}

      {/* Translation */}
      {translation && (
        <p className="text-sm text-foreground/80 leading-relaxed">
          {translation}
        </p>
      )}
    </div>
  );
}
