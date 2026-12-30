import {
  AuthorSchema,
  BookSchema,
  type Author,
  type Book,
} from "@bookverse/shared";

const SEED_TIMESTAMP = "2026-01-01T00:00:00.000Z";

const diegoSouza: Author = AuthorSchema.parse({
  id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  name: "Diego Souza",
  bio: "Diego Souza é apaixonado por tecnologia e trabalha com Desenvolvimento Web. Também é um eterno fã de ficção científica e escritor nas horas vagas. Carioca da gema, ama o Rio de Janeiro, cidade onde nasceu.",
  photoUrl: "/images/autor.jpg",
  createdAt: SEED_TIMESTAMP,
  updatedAt: SEED_TIMESTAMP,
});

const aEraArtificial: Book = BookSchema.parse({
  id: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
  slug: "a-era-artificial",
  title: "A Era Artificial",
  subtitle: "Um futuro sombrio a nosso caminho",
  synopsis:
    "A história em que a inteligência artificial permitiu aos robôs se tornarem a espécie dominante do nosso planeta. Uma luta incessante pela sobrevivência humana tem início em um cenário catastrófico dominado pela guerra e pelo caos.",
  highlightTitle: "Uma história intensa",
  highlightText:
    "Era Artificial - O Tempo Sombrio das Máquinas deixa o leitor apreensivo com algumas situações que ocorrem em um cenário catastrófico tomado pela destruição. E isso o leva a refletir: veremos um dia a tão temida singularidade tecnológica?",
  closingText:
    "O livro A Era Artificial apresenta um cenário apocalíptico no qual os robôs alcançaram sua independência e com isso se tornaram a espécie dominante do planeta. De que forma a humanidade pode enfrentar esse poderoso inimigo?",
  callToActionText:
    "Esses e mais detalhes podem ser vistos na história de ficção científica que promete fazer você refletir sobre o futuro da humanidade!",
  coverImageUrl: "/images/capa-livro.jpg",
  purchaseUrl: "https://amzn.to/3bXy1g9",
  genre: "Ficção Científica",
  authorId: diegoSouza.id,
  createdAt: SEED_TIMESTAMP,
  updatedAt: SEED_TIMESTAMP,
});

export const authors: Author[] = [diegoSouza];
export const books: Book[] = [aEraArtificial];
