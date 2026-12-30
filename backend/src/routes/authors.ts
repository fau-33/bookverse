import type { FastifyInstance } from "fastify";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/index.js";
import { toAuthor } from "../db/mappers.js";
import { authors } from "../db/schema.js";

interface AuthorIdParams {
  id: string;
}

export async function authorRoutes(app: FastifyInstance): Promise<void> {
  app.get("/authors", async () => {
    const rows = await db.select().from(authors);
    return rows.map(toAuthor);
  });

  app.get<{ Params: AuthorIdParams }>("/authors/:id", async (request, reply) => {
    const { id } = request.params;

    if (!z.uuid().safeParse(id).success) {
      return reply.code(404).send({ error: "Author not found" });
    }

    const [author] = await db
      .select()
      .from(authors)
      .where(eq(authors.id, id))
      .limit(1);

    if (!author) {
      return reply.code(404).send({ error: "Author not found" });
    }

    return toAuthor(author);
  });
}
