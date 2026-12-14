import { products } from "@/data/products";
import type { Category, Product, Status } from "@/types/product";

export type Sort = "newest" | "price-asc" | "price-desc";

export const isSold = (p: Product) => p.status === "sold";
export const formatPrice = (n: number) => "₱" + n.toLocaleString("en-PH");
export const getProduct = (id: string) => products.find((p) => p.id === id);

/** URL slug -> title + categories shown on that page. */
export const CATEGORY_GROUPS: Record<string, { label: string; categories: Category[] }> = {
  jackets: { label: "Jackets", categories: ["Jackets"] },
  tops: { label: "Tops", categories: ["Graphic Tees", "Hoodies", "Long Sleeves"] },
  bottoms: { label: "Bottoms", categories: ["Baggy Pants", "Jorts"] },
  accessories: { label: "Accessories", categories: ["Beanies", "Accessories"] },
  tees: { label: "Graphic Tees", categories: ["Graphic Tees"] },
  pants: { label: "Baggy Pants", categories: ["Baggy Pants"] },
  jorts: { label: "Jorts", categories: ["Jorts"] },
};

export interface Filters { q: string; category: Category | "all"; status: Status | "all"; sort: Sort }

export function filterProducts(list: Product[], f: Filters): Product[] {
  const q = f.q.trim().toLowerCase();
  return list
    .filter((p) => (f.category === "all" || p.category === f.category) && (f.status === "all" || p.status === f.status))
    .filter((p) => !q || [p.name, p.brand, p.id, p.category].join(" ").toLowerCase().includes(q))
    .sort((a, b) => {
      if (f.sort === "price-asc") return a.price - b.price;
      if (f.sort === "price-desc") return b.price - a.price;
      return Number(isSold(a)) - Number(isSold(b)) || b.id.localeCompare(a.id);
    });
}
