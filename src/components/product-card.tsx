import Link from "next/link";
import type { WooProduct } from "@/lib/woocommerce";

export function ProductCard({ product }: { product: WooProduct }) {
  const image = product.images[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        {image ? (
          <img
            src={image.src}
            alt={image.alt || product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            Sin imagen
          </div>
        )}
        {product.sale_price && (
          <span className="absolute top-3 left-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white">
            Oferta
          </span>
        )}
      </div>
      <div className="p-4">
        <h2 className="font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2">
          {product.name}
        </h2>
        {product.categories[0] && (
          <p className="mt-1 text-xs text-zinc-400">{product.categories[0].name}</p>
        )}
        <div className="mt-2 flex items-center gap-2">
          {product.sale_price ? (
            <>
              <span className="text-lg font-bold text-red-600">${product.sale_price}</span>
              <span className="text-sm text-zinc-400 line-through">${product.regular_price}</span>
            </>
          ) : (
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              ${product.price}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs text-zinc-500">
          {product.stock_status === "instock" ? "En stock" : "Agotado"}
        </p>
      </div>
    </Link>
  );
}
