import Image from "next/image";
import type { Book } from "@bookverse/shared";

interface BookHeroProps {
  book: Book;
}

export function BookHero({ book }: BookHeroProps) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-20">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
        {book.title}
      </h1>

      {book.subtitle ? (
        <p className="mt-4 font-serif text-xl italic text-zinc-300 sm:text-2xl">
          {book.subtitle}
        </p>
      ) : null}

      <div className="relative mt-10 aspect-[2/3] w-56 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/80 sm:w-64">
        <Image
          src={book.coverImageUrl}
          alt={`Capa do livro ${book.title}`}
          fill
          sizes="(max-width: 640px) 224px, 256px"
          className="object-cover"
          priority
        />
      </div>

      <p className="mt-10 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
        {book.synopsis}
      </p>

      {book.purchaseUrl ? (
        <a
          href={book.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center rounded-full bg-yellow-400 px-10 py-3.5 text-sm font-bold tracking-wider text-zinc-950 transition-colors hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
        >
          COMPRAR
        </a>
      ) : null}
    </section>
  );
}
