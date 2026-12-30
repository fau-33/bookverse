import Link from "next/link";

export default function BookNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
      <h1 className="font-serif text-3xl font-semibold text-zinc-50 sm:text-4xl">
        Livro não encontrado
      </h1>
      <p className="mt-4 max-w-md text-base text-zinc-400">
        A obra que você procurou não está disponível na estante do Bookverse.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-yellow-400 px-8 py-3 text-sm font-bold tracking-wider text-zinc-950 transition-colors hover:bg-yellow-300"
      >
        Voltar para a estante
      </Link>
    </main>
  );
}
