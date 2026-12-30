import { z } from "zod";

export const AuthorSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1, "Nome do autor é obrigatório").max(200),
  bio: z.string().trim().max(2000).optional(),
  nationality: z.string().trim().max(100).optional(),
  birthYear: z.number().int().min(0).max(new Date().getFullYear()).optional(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const CreateAuthorSchema = AuthorSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateAuthorSchema = CreateAuthorSchema.partial();

export type Author = z.infer<typeof AuthorSchema>;
export type CreateAuthorInput = z.infer<typeof CreateAuthorSchema>;
export type UpdateAuthorInput = z.infer<typeof UpdateAuthorSchema>;

export const BookSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1, "Título do livro é obrigatório").max(300),
  description: z.string().trim().max(5000).optional(),
  isbn: z.string().trim().min(10).max(17).optional(),
  publishedYear: z
    .number()
    .int()
    .min(0)
    .max(new Date().getFullYear() + 1)
    .optional(),
  genre: z.string().trim().max(100).optional(),
  pages: z.number().int().positive().optional(),
  coverUrl: z.url().optional(),
  authorId: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const CreateBookSchema = BookSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateBookSchema = CreateBookSchema.partial();

export type Book = z.infer<typeof BookSchema>;
export type CreateBookInput = z.infer<typeof CreateBookSchema>;
export type UpdateBookInput = z.infer<typeof UpdateBookSchema>;
