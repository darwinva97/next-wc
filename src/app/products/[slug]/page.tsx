import { getProductBySlug, getProducts } from "@/lib/woocommerce";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Producto no encontrado" };
  return {
    title: `${product.name} - NextWC`,
    description: product.short_description.replace(/<[^>]*>/g, "").slice(0, 160),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  // Fetch related products
  let related: Awaited<ReturnType<typeof getProducts>> = [];
  if (product.related_ids?.length) {
    const ids = product.related_ids.slice(0, 4);
    related = await getProducts({ include: ids.join(","), per_page: "4" });
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">Inicio</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white">Productos</Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-white">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Images */}
          <div className="space-y-4">
            {product.images[0] ? (
              <div className="overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                <img
                  src={product.images[0].src}
                  alt={product.images[0].alt || product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-square items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
                Sin imagen
              </div>
            )}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.slice(1, 5).map((img) => (
                  <div key={img.id} className="overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
                    <img src={img.src} alt={img.alt} className="aspect-square w-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.categories[0] && (
              <Link
                href={`/categories/${product.categories[0].slug}`}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
              >
                {product.categories[0].name}
              </Link>
            )}
            <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating_count > 0 && (
              <div className="mt-3 flex items-center gap-2 text-sm text-zinc-500">
                <span className="font-medium text-yellow-500">
                  {"★".repeat(Math.round(Number(product.average_rating)))}
                  {"☆".repeat(5 - Math.round(Number(product.average_rating)))}
                </span>
                <span>({product.rating_count} resenas)</span>
              </div>
            )}

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              {product.sale_price ? (
                <>
                  <span className="text-3xl font-bold text-red-600">${product.sale_price}</span>
                  <span className="text-xl text-zinc-400 line-through">${product.regular_price}</span>
                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                    -{Math.round((1 - Number(product.sale_price) / Number(product.regular_price)) * 100)}%
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold text-zinc-900 dark:text-white">${product.price}</span>
              )}
            </div>

            {/* Stock */}
            <div className="mt-4">
              {product.stock_status === "instock" ? (
                <span className="inline-flex items-center gap-1.5 text-sm text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  En stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-red-600">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Agotado
                </span>
              )}
            </div>

            {/* Attributes */}
            {product.attributes?.length > 0 && (
              <div className="mt-8 space-y-4">
                {product.attributes.map((attr) => (
                  <div key={attr.name}>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{attr.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {attr.options.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            {product.short_description && (
              <div className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Descripcion</h3>
                <div
                  className="prose prose-sm mt-3 max-w-none text-zinc-600 dark:text-zinc-400"
                  dangerouslySetInnerHTML={{ __html: product.short_description }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Full description */}
        {product.description && (
          <div className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Detalles del producto</h2>
            <div
              className="prose prose-zinc mt-6 max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Productos relacionados</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
