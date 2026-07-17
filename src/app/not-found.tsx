import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 text-center">
      <p className="font-arabic text-4xl text-primary mb-4">٤٠٤</p>
      <h1 className="text-3xl font-bold font-heading text-foreground mb-2">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-muted-foreground mb-8">
        Halaman yang Anda cari tidak tersedia.
      </p>
      <Link href="/" className={buttonVariants()}>
        Kembali ke Beranda
      </Link>
    </div>
  );
}
