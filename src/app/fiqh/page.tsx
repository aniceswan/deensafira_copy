import { Metadata } from "next";
import Link from "next/link";
import { getAllCategories } from "@/lib/fiqh/queries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IslamicDivider } from "@/components/ui/islamic-patterns";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fiqh",
  description: "Pelajari hukum-hukum Islam terstruktur dengan dalil dari Al-Quran dan Hadits",
};

export default async function FiqhPage() {
  const categories = await getAllCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading text-foreground">Fiqh</h1>
        <p className="mt-2 text-muted-foreground">
          Pelajari hukum-hukum Islam terstruktur dengan dalil langsung dari
          Al-Quran dan Hadits
        </p>
        <IslamicDivider className="mt-4 max-w-xs" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/fiqh/${cat.slug}`}>
            <Card className="group h-full transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
              <CardHeader>
                {cat.nameArabic && (
                  <p className="font-arabic text-xl text-primary mb-1">
                    {cat.nameArabic}
                  </p>
                )}
                <CardTitle className="font-heading">{cat.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{cat.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-12 lg:mt-16">
        <div className="rounded-2xl border border-dashed border-primary/40 p-8 text-center bg-primary/5">
          <h3 className="text-lg font-medium font-heading text-foreground mb-2 flex items-center justify-center gap-2">
            Insya Allah, koleksi akan terus bertambah
          </h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            Nantikan kehadiran materi, bab kajian hukum, dan literatur keislaman lainnya yang sedang dalam tahap penyusunan untuk dimasukkan pada pembaruan mendatang.
          </p>
        </div>
      </div>
    </div>
  );
}
