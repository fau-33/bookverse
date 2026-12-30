import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AuthorSection } from "@/components/AuthorSection";
import { BookCTA } from "@/components/BookCTA";
import { BookHero } from "@/components/BookHero";
import { BookSynopsis } from "@/components/BookSynopsis";
import { getBookBySlug } from "@/lib/api";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

async function BookDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBookBySlug(slug, { cache: "no-store" });

  if (!book) {
    notFound();
  }

  return (
    <article>
      <BookHero book={book} />
      <BookSynopsis book={book} />
      <AuthorSection author={book.author} />
      <BookCTA book={book} />
    </article>
  );
}

function BookDetailFallback() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <p className="text-sm text-zinc-400">Carregando livro...</p>
    </div>
  );
}

export default function BookPage({ params }: BookPageProps) {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-sm text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
          >
            Voltar para a estante
          </Link>
          <span className="font-serif text-sm font-medium text-zinc-500">
            Bookverse
          </span>
        </div>
      </header>

      <Suspense fallback={<BookDetailFallback />}>
        <BookDetailContent params={params} />
      </Suspense>
    </main>
  );
}
