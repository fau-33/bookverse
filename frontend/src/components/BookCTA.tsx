import type { Book } from "@bookverse/shared";

interface BookCTAProps {
  book: Book;
}

export function BookCTA({ book }: BookCTAProps) {
  if (!book.closingText && !book.callToActionText && !book.purchaseUrl) {
    return null;
  }

  return (
    <section className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-20">
        {book.closingText ? (
          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {book.closingText}
          </p>
        ) : null}

        {book.callToActionText ? (
          <p className="mt-6 max-w-2xl text-base font-semibold leading-relaxed text-zinc-100 sm:text-lg">
            {book.callToActionText}
          </p>
        ) : null}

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
      </div>
    </section>
  );
}
