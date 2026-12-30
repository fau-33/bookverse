import type { Book } from "@bookverse/shared";

interface BookSynopsisProps {
  book: Book;
}

export function BookSynopsis({ book }: BookSynopsisProps) {
  if (!book.highlightTitle && !book.highlightText) {
    return null;
  }

  return (
    <section className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-20">
        {book.highlightTitle ? (
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            {book.highlightTitle}
          </h2>
        ) : null}

        {book.highlightText ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {book.highlightText}
          </p>
        ) : null}
      </div>
    </section>
  );
}
