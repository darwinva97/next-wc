import { getCategoryBySlug, getProducts } from "@/lib/woocommerce";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Categoria no encontrada" };
  return { title: `${category.name} - NextWC` };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) notFound();

  const products = await getProducts({
    category: String(category.id),
    per_page: "20",
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-zinc-950 text-white">
        {category.image && (
          <img
            src={category.image.src}
            alt={category.image.alt || category.name}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-white">Categorias</Link>
            <span>/</span>
            <span className="text-white">{category.name}</span>
          </nav>
          <h1 className="text-4xl font-bold">{category.name}</h1>
          <p className="mt-2 text-zinc-300">{category.count} productos</p>
          {category.description && (
            <p className="mt-4 max-w-2xl text-zinc-400">{category.description}</p>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-zinc-500">No hay productos en esta categoria.</p>
            <Link href="/products" className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500">
              Ver todos los productos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
