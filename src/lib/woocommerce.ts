const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL!;
const APP_USER = process.env.WP_APP_USER!;
const APP_PASSWORD = process.env.WP_APP_PASSWORD!;

export async function wooFetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`/wp-json/wc/v3/${endpoint}`, API_URL);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
  }

  const credentials = Buffer.from(`${APP_USER}:${APP_PASSWORD}`).toString("base64");

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Basic ${credentials}`,
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// --- Types ---

export type WooProduct = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  price: string;
  regular_price: string;
  sale_price: string;
  description: string;
  short_description: string;
  images: { id: number; src: string; alt: string }[];
  categories: { id: number; name: string; slug: string }[];
  stock_status: string;
  average_rating: string;
  rating_count: number;
  related_ids: number[];
  attributes: { name: string; options: string[] }[];
};

export type WooCategory = {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  count: number;
  image: { src: string; alt: string } | null;
};

// --- Products ---

export async function getProducts(params?: Record<string, string>) {
  return wooFetch<WooProduct[]>("products", params);
}

export async function getProductBySlug(slug: string) {
  const products = await wooFetch<WooProduct[]>("products", { slug });
  return products[0] ?? null;
}

export async function getProduct(id: number) {
  return wooFetch<WooProduct>(`products/${id}`);
}

// --- Categories ---

export async function getCategories(params?: Record<string, string>) {
  return wooFetch<WooCategory[]>("products/categories", { per_page: "100", ...params });
}

export async function getCategoryBySlug(slug: string) {
  const categories = await wooFetch<WooCategory[]>("products/categories", { slug });
  return categories[0] ?? null;
}
