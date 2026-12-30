"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import type { ExternalBook } from "@bookverse/shared";
import { searchExternalBooks } from "@/lib/api";

export function BookSearch() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [results, setResults] = useState<ExternalBook[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setErrorMessage("Digite um termo para pesquisar livros.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSubmittedQuery(trimmed);

    try {
      const books = await searchExternalBooks(trimmed);
      setResults(books);
    } catch {
      setResults([]);
      setErrorMessage(
        "Não foi possível concluir a busca agora. Tente novamente em instantes.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      className="border-t border-zinc-800 px-6 py-16 sm:py-20"
      aria-label="Buscar livros na Google Books"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Explorar outros livros
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Pesquise títulos, autores ou temas em português diretamente pela
            Google Books.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            role="search"
          >
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ex.: ficção científica, Machado de Assis, IA..."
              aria-label="Buscar livros por título, autor ou assunto"
              className="flex-1 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-yellow-400 px-8 py-3 text-xs font-bold tracking-wider text-zinc-950 transition-colors hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Buscando..." : "BUSCAR"}
            </button>
          </form>
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="mt-8 text-center text-sm text-red-400"
          >
            {errorMessage}
          </p>
        ) : null}

        {isLoading ? (
          <p className="mt-10 text-center text-sm text-zinc-400">
            Consultando resultados para &ldquo;{submittedQuery}&rdquo;...
          </p>
        ) : null}

        {!isLoading && !errorMessage && submittedQuery && results.length === 0 ? (
          <p className="mt-10 text-center text-sm text-zinc-400">
            Nenhum livro encontrado para &ldquo;{submittedQuery}&rdquo;.
          </p>
        ) : null}

        {!isLoading && results.length > 0 ? (
          <div className="mt-12">
            <p className="mb-8 text-center text-sm text-zinc-400">
              {results.length} resultado{results.length === 1 ? "" : "s"} para{" "}
              <span className="text-zinc-200">&ldquo;{submittedQuery}&rdquo;</span>
            </p>

            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((book) => {
                const actionUrl = book.buyUrl ?? book.previewUrl;
                const actionLabel = book.buyUrl ? "COMPRAR" : "VER LIVRO";

                return (
                  <li
                    key={book.id}
                    className="flex flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 text-center"
                  >
                    <div className="relative aspect-[2/3] w-36 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-lg shadow-black/70">
                      {book.thumbnailUrl ? (
                        <Image
                          src={book.thumbnailUrl}
                          alt={`Capa do livro ${book.title}`}
                          fill
                          sizes="144px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center px-3 text-xs text-zinc-500">
                          Sem capa
                        </div>
                      )}
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold text-zinc-50">
                      {book.title}
                    </h3>

                    {book.subtitle ? (
                      <p className="mt-1 font-serif text-sm italic text-zinc-400">
                        {book.subtitle}
                      </p>
                    ) : null}

                    <p className="mt-2 text-xs font-medium text-zinc-400">
                      {book.authors.length > 0
                        ? book.authors.join(", ")
                        : "Autor não informado"}
                    </p>

                    {book.description ? (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                        {book.description}
                      </p>
                    ) : null}

                    <div className="mt-auto pt-6">
                      {actionUrl ? (
                        <a
                          href={actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-7 py-2.5 text-xs font-bold tracking-wider text-zinc-950 transition-colors hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
                        >
                          {actionLabel}
                        </a>
                      ) : (
                        <span className="text-xs text-zinc-500">
                          Link indisponível
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
