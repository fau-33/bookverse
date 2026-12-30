import type { FastifyInstance } from "fastify";
import type { BookWithAuthor } from "@bookverse/shared";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { toAuthor, toBook } from "../db/mappers.js";
import { authors, books } from "../db/schema.js";

interface BookSlugParams {
  slug: string;
}

export async function bookRoutes(app: FastifyInstance): Promise<void> {
  app.get("/books", async () => {
    const rows = await db.select().from(books);
    return rows.map(toBook);
  });

  app.get<{ Params: BookSlugParams }>("/books/:slug", async (request, reply) => {
    const { slug } = request.params;

    const [result] = await db
      .select({
        book: books,
        author: authors,
      })
      .from(books)
      .innerJoin(authors, eq(books.authorId, authors.id))
      .where(eq(books.slug, slug))
      .limit(1);

    if (!result) {
      return reply.code(404).send({ error: "Book not found" });
    }

    const response: BookWithAuthor = {
      ...toBook(result.book),
      author: toAuthor(result.author),
    };

    return response;
  });
}
