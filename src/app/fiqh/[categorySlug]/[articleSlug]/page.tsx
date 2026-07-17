import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getDalilByArticle } from "@/lib/fiqh/queries";
import { DalilReference } from "@/components/fiqh/dalil-reference";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ categorySlug: string; articleSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug, articleSlug } = await params;
  const data = await getArticleBySlug(categorySlug, articleSlug);
  if (!data) return { title: "Artikel tidak ditemukan" };
  return {
    title: data.article.title,
    description: data.article.summary ?? data.article.title,
  };
}

// Simple markdown-like rendering (headings and bold)
function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="text-lg font-semibold font-heading text-foreground mt-6 mb-2">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-base font-semibold text-foreground mt-4 mb-2">
          {line.slice(4)}
        </h3>
      );
    } else if (line.match(/^\d+\.\s/)) {
      // Numbered list item
      const text = line.replace(/^\d+\.\s/, "");
      const rendered = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      elements.push(
        <li
          key={i}
          className="text-sm text-foreground/80 leading-relaxed ml-4 list-decimal"
          dangerouslySetInnerHTML={{ __html: rendered }}
        />
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
    } else {
      const rendered = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      elements.push(
        <p
          key={i}
          className="text-sm text-foreground/80 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: rendered }}
        />
      );
    }
  }

  return elements;
}

export default async function ArticlePage({ params }: PageProps) {
  const { categorySlug, articleSlug } = await params;
  const data = await getArticleBySlug(categorySlug, articleSlug);
  if (!data) notFound();

  const { article, subcategory, category } = data;
  const dalilList = await getDalilByArticle(article.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/fiqh" className="hover:text-primary transition-colors">
          Fiqh
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/fiqh/${categorySlug}`} className="hover:text-primary transition-colors">
          {category.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{article.title}</span>
      </nav>

      {/* Article Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{category.name}</Badge>
          <Badge variant="secondary">{subcategory.name}</Badge>
        </div>
        <h1 className="text-2xl font-bold font-heading text-foreground">
          {article.title}
        </h1>
        {article.summary && (
          <p className="text-muted-foreground mt-2">{article.summary}</p>
        )}
      </div>

      <Separator className="mb-6" />

      {/* Article Content */}
      <article className="prose-sm">{renderContent(article.content)}</article>

      {/* Dalil References */}
      {dalilList.length > 0 && (
        <div className="mt-8">
          <Separator className="mb-6" />
          <h2 className="text-lg font-semibold font-heading text-foreground mb-4">
            Dalil ({dalilList.length})
          </h2>
          <div className="space-y-3">
            {dalilList.map((dalil) => (
              <DalilReference key={dalil.id} dalil={dalil} />
            ))}
          </div>
        </div>
      )}

      {/* Back */}
      <div className="mt-8 pt-6 border-t">
        <Link
          href={`/fiqh/${categorySlug}`}
          className={buttonVariants({ variant: "outline" })}
        >
          &larr; Kembali ke {category.name}
        </Link>
      </div>
    </div>
  );
}
