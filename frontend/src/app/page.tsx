import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getBooks } from "@/lib/api";

async function BookCatalog() {
  const books = await getBooks({ cache: "no-store" });

  if (books.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-base text-zinc-400">
          Nenhum livro cadastrado na estante no momento.
        </p>
      </div>
    );
  }

  return (
    <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-10">
      {books.map((book) => (
        <li
          key={book.id}
          className="flex w-full max-w-xs flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 text-center"
        >
          <Link
            href={`/books/${book.slug}`}
            className="group relative aspect-[2/3] w-48 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-xl shadow-black/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
          >
            <Image
              src={book.coverImageUrl}
              alt={`Capa do livro ${book.title}`}
              fill
              sizes="192px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          <h2 className="mt-6 font-serif text-2xl font-semibold text-zinc-50">
            <Link
              href={`/books/${book.slug}`}
              className="transition-colors hover:text-yellow-400"
            >
              {book.title}
            </Link>
          </h2>

          {book.subtitle ? (
            <p className="mt-2 font-serif text-base italic text-zinc-400">
              {book.subtitle}
            </p>
          ) : null}

          <Link
            href={`/books/${book.slug}`}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-yellow-400 px-7 py-2.5 text-xs font-bold tracking-wider text-zinc-950 transition-colors hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
          >
            Ver obra
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CatalogFallback() {
  return (
    <div className="py-16 text-center">
      <p className="text-sm text-zinc-400">Carregando catálogo...</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Bookverse
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Estante digital de obras literárias selecionadas. Escolha um título
            para explorar a sinopse completa e conhecer seu autor.
          </p>
        </div>
      </header>

      <section className="px-6 py-16 sm:py-20" aria-label="Catálogo de livros">
        <Suspense fallback={<CatalogFallback />}>
          <BookCatalog />
        </Suspense>
      </section>
    </main>
  );
}
