"use client";

import { Button } from "@/components/ui/button";

export default function QuranError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <h2 className="text-2xl font-bold font-heading text-foreground mb-2">
        Gagal Memuat Al-Quran
      </h2>
      <p className="text-muted-foreground mb-6">
        Terjadi kesalahan saat memuat data. Pastikan database sudah ter-seed.
      </p>
      <Button onClick={reset}>Coba Lagi</Button>
    </div>
  );
}
