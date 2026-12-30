import type { FastifyInstance } from "fastify";
import { ExternalBookSchema, type ExternalBook } from "@bookverse/shared";
import { z } from "zod";

const GOOGLE_BOOKS_API_URL = "https://www.googleapis.com/books/v1/volumes";
const OPEN_LIBRARY_SEARCH_URL = "https://openlibrary.org/search.json";
const MAX_DESCRIPTION_LENGTH = 240;

interface SearchBooksQuery {
  q?: string;
}

const GoogleBookVolumeSchema = z.object({
  id: z.string(),
  volumeInfo: z
    .object({
      title: z.string().optional(),
      subtitle: z.string().optional(),
      authors: z.array(z.string()).optional(),
      description: z.string().optional(),
      publishedDate: z.string().optional(),
      previewLink: z.string().optional(),
      infoLink: z.string().optional(),
      imageLinks: z
        .object({
          thumbnail: z.string().optional(),
          smallThumbnail: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  saleInfo: z
    .object({
      buyLink: z.string().optional(),
    })
    .optional(),
});

const GoogleBooksApiResponseSchema = z.object({
  items: z.array(GoogleBookVolumeSchema).optional(),
});

const OpenLibraryDocSchema = z.object({
  key: z.string().optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  author_name: z.array(z.string()).optional(),
  cover_i: z.number().int().positive().optional(),
  first_publish_year: z.number().int().optional(),
  first_sentence: z.union([z.string(), z.array(z.string())]).optional(),
});

const OpenLibraryResponseSchema = z.object({
  docs: z.array(OpenLibraryDocSchema).optional(),
});

function toHttpsUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) {
    return undefined;
  }

  const normalized = rawUrl.trim().replace(/^http:\/\//i, "https://");
  return z.url().safeParse(normalized).success ? normalized : undefined;
}

function formatShortDescription(rawDescription?: string): string | undefined {
  if (!rawDescription) {
    return undefined;
  }

  const plainText = rawDescription
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plainText) {
    return undefined;
  }

  if (plainText.length <= MAX_DESCRIPTION_LENGTH) {
    return plainText;
  }

  return `${plainText.slice(0, MAX_DESCRIPTION_LENGTH - 1).trimEnd()}…`;
}

async function fetchFromGoogleBooks(query: string): Promise<ExternalBook[]> {
  const url = new URL(GOOGLE_BOOKS_API_URL);
  url.searchParams.set("q", query);
  url.searchParams.set("langRestrict", "pt");
  url.searchParams.set("maxResults", "12");

  if (process.env.GOOGLE_BOOKS_API_KEY) {
    url.searchParams.set("key", process.env.GOOGLE_BOOKS_API_KEY);
  }

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Google Books API responded with HTTP ${response.status}`);
  }

  const rawJson: unknown = await response.json();
  const parsed = GoogleBooksApiResponseSchema.parse(rawJson);
  const mappedBooks: ExternalBook[] = [];

  for (const item of parsed.items ?? []) {
    const title = item.volumeInfo?.title?.trim();
    if (!title) {
      continue;
    }

    const subtitle = item.volumeInfo?.subtitle?.trim() || undefined;
    const authors = (item.volumeInfo?.authors ?? [])
      .map((author) => author.trim())
      .filter(Boolean);
    const description = formatShortDescription(item.volumeInfo?.description);
    const thumbnailUrl = toHttpsUrl(
      item.volumeInfo?.imageLinks?.thumbnail ??
        item.volumeInfo?.imageLinks?.smallThumbnail,
    );
    const previewUrl = toHttpsUrl(
      item.volumeInfo?.infoLink ?? item.volumeInfo?.previewLink,
    );
    const buyUrl = toHttpsUrl(item.saleInfo?.buyLink);
    const publishedDate = item.volumeInfo?.publishedDate?.trim() || undefined;

    const candidate = ExternalBookSchema.safeParse({
      id: item.id,
      title,
      ...(subtitle ? { subtitle } : {}),
      authors,
      ...(description ? { description } : {}),
      ...(thumbnailUrl ? { thumbnailUrl } : {}),
      ...(previewUrl ? { previewUrl } : {}),
      ...(buyUrl ? { buyUrl } : {}),
      ...(publishedDate ? { publishedDate } : {}),
    });

    if (candidate.success) {
      mappedBooks.push(candidate.data);
    }
  }

  return mappedBooks;
}

async function fetchFromOpenLibrary(query: string): Promise<ExternalBook[]> {
  const url = new URL(OPEN_LIBRARY_SEARCH_URL);
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "12");
  url.searchParams.set(
    "fields",
    "key,title,subtitle,author_name,cover_i,first_publish_year,first_sentence",
  );

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "Bookverse/1.0 (https://github.com/fau-33/bookverse)",
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Open Library API responded with HTTP ${response.status}`);
  }

  const rawJson: unknown = await response.json();
  const parsed = OpenLibraryResponseSchema.parse(rawJson);
  const mappedBooks: ExternalBook[] = [];

  for (const [index, doc] of (parsed.docs ?? []).entries()) {
    const title = doc.title?.trim();
    if (!title) {
      continue;
    }

    const subtitle = doc.subtitle?.trim() || undefined;
    const authors = (doc.author_name ?? [])
      .map((author) => author.trim())
      .filter(Boolean);
    const rawSentence = Array.isArray(doc.first_sentence)
      ? doc.first_sentence[0]
      : doc.first_sentence;
    const description = formatShortDescription(rawSentence);
    const thumbnailUrl = doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
      : undefined;
    const previewUrl = doc.key
      ? `https://openlibrary.org${doc.key}`
      : undefined;
    const publishedDate = doc.first_publish_year
      ? String(doc.first_publish_year)
      : undefined;

    const candidate = ExternalBookSchema.safeParse({
      id: doc.key ?? `openlibrary-${index}`,
      title,
      ...(subtitle ? { subtitle } : {}),
      authors,
      ...(description ? { description } : {}),
      ...(thumbnailUrl ? { thumbnailUrl } : {}),
      ...(previewUrl ? { previewUrl } : {}),
      ...(publishedDate ? { publishedDate } : {}),
    });

    if (candidate.success) {
      mappedBooks.push(candidate.data);
    }
  }

  return mappedBooks;
}

export async function googleBooksRoutes(app: FastifyInstance): Promise<void> {
  app.get<{ Querystring: SearchBooksQuery }>(
    "/books/search",
    async (request, reply) => {
      const rawQuery =
        typeof request.query.q === "string" ? request.query.q.trim() : "";

      if (!rawQuery) {
        return reply
          .code(400)
          .send({ error: "Query parameter 'q' is required" });
      }

      if (rawQuery.length > 200) {
        return reply.code(400).send({
          error: "Query parameter 'q' must be 200 characters or fewer",
        });
      }

      try {
        return await fetchFromGoogleBooks(rawQuery);
      } catch (googleErr) {
        request.log.warn(
          { err: googleErr },
          "Google Books API unavailable or rate-limited; falling back to Open Library",
        );

        try {
          return await fetchFromOpenLibrary(rawQuery);
        } catch (fallbackErr) {
          request.log.error(
            { err: fallbackErr },
            "Both Google Books and Open Library search failed",
          );
          return reply
            .code(502)
            .send({ error: "Failed to fetch external books" });
        }
      }
    },
  );
}
