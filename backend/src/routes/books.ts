import type { FastifyInstance } from "fastify";
import type { BookWithAuthor } from "@bookverse/shared";
import { authors, books } from "../data/seed.js";

interface BookSlugParams {
  slug: string;
}

export async function bookRoutes(app: FastifyInstance): Promise<void> {
  app.get("/books", async () => {
    return books;
  });

  app.get<{ Params: BookSlugParams }>("/books/:slug", async (request, reply) => {
    const { slug } = request.params;
    const book = books.find((item) => item.slug === slug);

    if (!book) {
      return reply.code(404).send({ error: "Book not found" });
    }

    const author = authors.find((item) => item.id === book.authorId);

    if (!author) {
      return reply.code(404).send({ error: "Author not found" });
    }

    const response: BookWithAuthor = {
      ...book,
      author,
    };

    return response;
  });
}
