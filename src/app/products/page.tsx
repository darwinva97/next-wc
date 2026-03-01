import { getProducts, getCategories } from "@/lib/woocommerce";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productos - NextWC",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; orderby?: string; order?: string }>;
}) {
  const params = await searchParams;

  const fetchParams: Record<string, string> = { per_page: "20" };
  if (params.category) fetchParams.category = params.category;
  if (params.orderby) fetchParams.orderby = params.orderby;
  if (params.order) fetchParams.order = params.order;

  const [products, categories] = await Promise.all([
    getProducts(fetchParams),
    getCategories(),
  ]);

  const visibleCategories = categories.filter((c) => c.slug !== "uncategorized");

  return (
    <div className="min-h-screen">
      <div className="border-b border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Productos
          </h1>
          <p className="mt-2 text-zinc-500">{products.length} productos encontrados</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 lg:w-56">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Categorias</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/products"
                  className={`text-sm ${!params.category ? "font-semibold text-indigo-600" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"}`}
                >
                  Todas
                </Link>
              </li>
              {visibleCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className={`text-sm ${params.category === String(cat.id) ? "font-semibold text-indigo-600" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"}`}
                  >
                    {cat.name} ({cat.count})
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-semibold text-zinc-900 dark:text-white">Ordenar por</h3>
            <ul className="mt-3 space-y-2">
              {[
                { label: "Recientes", orderby: "date", order: "desc" },
                { label: "Precio: menor a mayor", orderby: "price", order: "asc" },
                { label: "Precio: mayor a menor", orderby: "price", order: "desc" },
                { label: "Popularidad", orderby: "popularity", order: "desc" },
              ].map((opt) => (
                <li key={opt.label}>
                  <Link
                    href={`/products?orderby=${opt.orderby}&order=${opt.order}${params.category ? `&category=${params.category}` : ""}`}
                    className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  >
                    {opt.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {products.length === 0 && (
              <p className="py-20 text-center text-zinc-500">No se encontraron productos.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
