import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { pool } from "./db/index.js";
import { googleBooksRoutes } from "./routes/googleBooks.js";
import { bookRoutes } from "./routes/books.js";
import { authorRoutes } from "./routes/authors.js";

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: true,
});

app.get("/health", async () => {
  return { status: "ok" };
});

await app.register(googleBooksRoutes);
await app.register(bookRoutes);
await app.register(authorRoutes);

app.addHook("onClose", async () => {
  await pool.end();
});

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";

try {
  await app.listen({ port, host });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
