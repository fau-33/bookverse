import type { Author, Book } from "@bookverse/shared";
import type { AuthorRow, BookRow } from "./schema.js";

export function toAuthor(row: AuthorRow): Author {
  return {
    id: row.id,
    name: row.name,
    bio: row.bio,
    photoUrl: row.photoUrl,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function toBook(row: BookRow): Book {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    ...(row.subtitle !== null ? { subtitle: row.subtitle } : {}),
    synopsis: row.synopsis,
    ...(row.highlightTitle !== null ? { highlightTitle: row.highlightTitle } : {}),
    ...(row.highlightText !== null ? { highlightText: row.highlightText } : {}),
    ...(row.closingText !== null ? { closingText: row.closingText } : {}),
    ...(row.callToActionText !== null
      ? { callToActionText: row.callToActionText }
      : {}),
    coverImageUrl: row.coverImageUrl,
    ...(row.purchaseUrl !== null ? { purchaseUrl: row.purchaseUrl } : {}),
    ...(row.genre !== null ? { genre: row.genre } : {}),
    authorId: row.authorId,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}
