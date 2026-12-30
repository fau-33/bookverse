import Image from "next/image";
import type { Author } from "@bookverse/shared";

interface AuthorSectionProps {
  author: Author;
}

export function AuthorSection({ author }: AuthorSectionProps) {
  return (
    <section className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-20">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Informações sobre o autor
        </h2>

        <div className="relative mt-8 aspect-[4/5] w-44 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-xl shadow-black/70 sm:w-48">
          <Image
            src={author.photoUrl}
            alt={`Foto do autor ${author.name}`}
            fill
            sizes="(max-width: 640px) 176px, 192px"
            className="object-cover object-top"
          />
        </div>

        <h3 className="mt-6 text-lg font-semibold text-zinc-100 sm:text-xl">
          {author.name}
        </h3>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {author.bio}
        </p>
      </div>
    </section>
  );
}
