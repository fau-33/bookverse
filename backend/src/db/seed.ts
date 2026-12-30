import "dotenv/config";
import { authors as seedAuthors, books as seedBooks } from "../data/seed.js";
import { db, pool } from "./index.js";
import { authors, books } from "./schema.js";

async function seed(): Promise<void> {
  try {
    for (const author of seedAuthors) {
      await db
        .insert(authors)
        .values({
          id: author.id,
          name: author.name,
          bio: author.bio,
          photoUrl: author.photoUrl,
          createdAt: new Date(author.createdAt),
          updatedAt: new Date(author.updatedAt),
        })
        .onConflictDoNothing();
    }

    for (const book of seedBooks) {
      await db
        .insert(books)
        .values({
          id: book.id,
          slug: book.slug,
          title: book.title,
          subtitle: book.subtitle ?? null,
          synopsis: book.synopsis,
          highlightTitle: book.highlightTitle ?? null,
          highlightText: book.highlightText ?? null,
          closingText: book.closingText ?? null,
          callToActionText: book.callToActionText ?? null,
          coverImageUrl: book.coverImageUrl,
          purchaseUrl: book.purchaseUrl ?? null,
          genre: book.genre ?? null,
          authorId: book.authorId,
          createdAt: new Date(book.createdAt),
          updatedAt: new Date(book.updatedAt),
        })
        .onConflictDoNothing();
    }

    console.log(
      `Seed completed successfully (${seedAuthors.length} author(s), ${seedBooks.length} book(s)).`,
    );
  } finally {
    await pool.end();
  }
}

seed().catch((err) => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});
