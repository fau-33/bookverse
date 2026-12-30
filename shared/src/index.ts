import { z } from "zod";

export const AuthorSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1, "Author name is required").max(200),
  bio: z.string().trim().min(1, "Author bio is required").max(2000),
  photoUrl: z.string().trim().min(1, "Author photo URL is required"),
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
  slug: z
    .string()
    .trim()
    .min(1, "Book slug is required")
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  title: z.string().trim().min(1, "Book title is required").max(300),
  subtitle: z.string().trim().max(300).optional(),
  synopsis: z.string().trim().min(1, "Book synopsis is required").max(5000),
  highlightTitle: z.string().trim().max(200).optional(),
  highlightText: z.string().trim().max(5000).optional(),
  closingText: z.string().trim().max(5000).optional(),
  callToActionText: z.string().trim().max(1000).optional(),
  coverImageUrl: z.string().trim().min(1, "Book cover image URL is required"),
  purchaseUrl: z.url().optional(),
  genre: z.string().trim().max(100).optional(),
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

export const BookWithAuthorSchema = BookSchema.extend({
  author: AuthorSchema,
});

export type Book = z.infer<typeof BookSchema>;
export type CreateBookInput = z.infer<typeof CreateBookSchema>;
export type UpdateBookInput = z.infer<typeof UpdateBookSchema>;
export type BookWithAuthor = z.infer<typeof BookWithAuthorSchema>;

export const ExternalBookSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(1),
  subtitle: z.string().trim().optional(),
  authors: z.array(z.string().trim().min(1)),
  description: z.string().trim().optional(),
  thumbnailUrl: z.url().optional(),
  previewUrl: z.url().optional(),
  buyUrl: z.url().optional(),
  publishedDate: z.string().trim().optional(),
});

export type ExternalBook = z.infer<typeof ExternalBookSchema>;
