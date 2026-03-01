import { getCategories } from "@/lib/woocommerce";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categorias - NextWC",
};

export default async function CategoriesPage() {
  const categories = await getCategories();
  const visibleCategories = categories.filter((c) => c.slug !== "uncategorized");

  return (
    <div className="min-h-screen">
      <div className="border-b border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Categorias
          </h1>
          <p className="mt-2 text-zinc-500">{visibleCategories.length} categorias</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative flex h-56 items-end overflow-hidden rounded-2xl bg-zinc-100 p-6 transition-shadow hover:shadow-xl dark:bg-zinc-900"
            >
              {cat.image && (
                <img
                  src={cat.image.src}
                  alt={cat.image.alt || cat.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative">
                <h2 className="text-xl font-bold text-white">{cat.name}</h2>
                <p className="mt-1 text-sm text-zinc-300">{cat.count} productos</p>
                {cat.description && (
                  <p className="mt-2 text-sm text-zinc-300 line-clamp-2">{cat.description}</p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {visibleCategories.length === 0 && (
          <p className="py-20 text-center text-zinc-500">No se encontraron categorias.</p>
        )}
      </div>
    </div>
  );
}
