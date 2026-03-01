import Link from "next/link";
import { getProducts, getCategories } from "@/lib/woocommerce";
import { ProductCard } from "@/components/product-card";

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts({ per_page: "8", orderby: "date", order: "desc" }),
    getCategories({ per_page: "6", orderby: "count", order: "desc" }),
  ]);

  const featuredProducts = products.slice(0, 4);
  const latestProducts = products.slice(0, 8);
  const visibleCategories = categories.filter((c) => c.slug !== "uncategorized");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-purple-600/20" />
        <div className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
          <h1 className="max-w-2xl text-5xl font-bold tracking-tight sm:text-6xl">
            Tu tienda online
          </h1>
          <p className="mt-6 max-w-lg text-lg text-zinc-300">
            Descubre nuestra coleccion de productos con los mejores precios y la mejor calidad.
          </p>
          <div className="mt-10 flex gap-4">
            <Link
              href="/products"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200"
            >
              Ver productos
            </Link>
            <Link
              href="/categories"
              className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-400"
            >
              Categorias
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      {visibleCategories.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Categorias</h2>
            <Link href="/categories" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
              Ver todas
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visibleCategories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group relative flex h-36 items-end overflow-hidden rounded-xl bg-zinc-100 p-5 transition-shadow hover:shadow-lg dark:bg-zinc-900"
              >
                {cat.image && (
                  <img
                    src={cat.image.src}
                    alt={cat.image.alt || cat.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="relative">
                  <h3 className="font-semibold text-white">{cat.name}</h3>
                  <p className="text-xs text-zinc-300">{cat.count} productos</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="bg-zinc-50 dark:bg-zinc-900/50">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Productos destacados</h2>
              <Link href="/products" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                Ver todos
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Products */}
      {latestProducts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Ultimos productos</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-indigo-600">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">No te pierdas nuestras ofertas</h2>
          <p className="mt-4 text-indigo-100">Visita nuestro catalogo completo de productos</p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
          >
            Explorar tienda
          </Link>
        </div>
      </section>
    </div>
  );
}
