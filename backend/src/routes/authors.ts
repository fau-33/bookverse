import type { FastifyInstance } from "fastify";
import { authors } from "../data/seed.js";

interface AuthorIdParams {
  id: string;
}

export async function authorRoutes(app: FastifyInstance): Promise<void> {
  app.get("/authors", async () => {
    return authors;
  });

  app.get<{ Params: AuthorIdParams }>("/authors/:id", async (request, reply) => {
    const { id } = request.params;
    const author = authors.find((item) => item.id === id);

    if (!author) {
      return reply.code(404).send({ error: "Author not found" });
    }

    return author;
  });
}
