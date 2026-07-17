import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getSubcategoriesWithArticles } from "@/lib/fiqh/queries";
import { Card, CardContent } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ categorySlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return { title: "Kategori tidak ditemukan" };
  return {
    title: `Fiqh ${category.name}`,
    description: category.description ?? `Bab-bab dalam fiqh ${category.name}`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const subcategories = await getSubcategoriesWithArticles(category.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/fiqh" className="hover:text-primary transition-colors">
          Fiqh
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        {category.nameArabic && (
          <p className="font-arabic text-2xl text-primary mb-1">
            {category.nameArabic}
          </p>
        )}
        <h1 className="text-2xl font-bold font-heading text-foreground">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-muted-foreground mt-2">{category.description}</p>
        )}
      </div>

      {/* Subcategories + Articles */}
      <div className="space-y-8">
        {subcategories.map((sub) => (
          <div key={sub.id}>
            <h2 className="text-lg font-semibold font-heading text-foreground mb-3">
              {sub.name}
            </h2>
            {sub.description && (
              <p className="text-sm text-muted-foreground mb-3">
                {sub.description}
              </p>
            )}
            <div className="space-y-2">
              {sub.articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/fiqh/${categorySlug}/${article.slug}`}
                >
                  <Card className="group transition-all hover:shadow-sm hover:border-primary/20">
                    <CardContent className="flex items-center gap-4 py-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground">
                          {article.title}
                        </h3>
                        {article.summary && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {article.summary}
                          </p>
                        )}
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
