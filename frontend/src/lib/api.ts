import {
  AuthorSchema,
  BookSchema,
  BookWithAuthorSchema,
  ExternalBookSchema,
  type Author,
  type Book,
  type BookWithAuthor,
  type ExternalBook,
} from "@bookverse/shared";
import { z } from "zod";

const DEFAULT_API_URL = "http://localhost:3001";

function getApiBaseUrl(): string {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL;
  return rawUrl.replace(/\/+$/, "");
}

async function fetchJson(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const url = `${getApiBaseUrl()}${path}`;
  return fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...init?.headers,
    },
  });
}

export async function getBooks(init?: RequestInit): Promise<Book[]> {
  const response = await fetchJson("/books", init);

  if (!response.ok) {
    throw new Error(`Failed to fetch books (HTTP ${response.status})`);
  }

  const data: unknown = await response.json();
  return z.array(BookSchema).parse(data);
}

export async function getBookBySlug(
  slug: string,
  init?: RequestInit,
): Promise<BookWithAuthor | null> {
  const response = await fetchJson(`/books/${encodeURIComponent(slug)}`, init);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch book "${slug}" (HTTP ${response.status})`,
    );
  }

  const data: unknown = await response.json();
  return BookWithAuthorSchema.parse(data);
}

export async function getAuthors(init?: RequestInit): Promise<Author[]> {
  const response = await fetchJson("/authors", init);

  if (!response.ok) {
    throw new Error(`Failed to fetch authors (HTTP ${response.status})`);
  }

  const data: unknown = await response.json();
  return z.array(AuthorSchema).parse(data);
}

export async function searchExternalBooks(
  query: string,
  init?: RequestInit,
): Promise<ExternalBook[]> {
  const trimmed = query.trim();

  if (!trimmed) {
    return [];
  }

  const response = await fetchJson(
    `/books/search?q=${encodeURIComponent(trimmed)}`,
    init,
  );

  if (!response.ok) {
    throw new Error(`Failed to search books (HTTP ${response.status})`);
  }

  const data: unknown = await response.json();
  return z.array(ExternalBookSchema).parse(data);
}
