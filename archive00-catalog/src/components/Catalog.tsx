"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductGrid } from "@/components/ProductCard";
import { filterProducts, type Sort } from "@/lib/products";
import { CATEGORIES, type Category, type Product, type Status } from "@/types/product";

/** Searchable, filterable, sortable product grid. */
export function Catalog({ products, initialStatus = "all" }: { products: Product[]; initialStatus?: Status | "all" }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [status, setStatus] = useState<Status | "all">(initialStatus);
  const [sort, setSort] = useState<Sort>("newest");
  const items = useMemo(() => filterProducts(products, { q, category, status, sort }), [products, q, category, status, sort]);

  return (
    <>
      <div className="my-5 flex flex-wrap gap-2 font-cond uppercase">
        <label className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-mute" aria-hidden />
          <input className="field w-full pl-9" placeholder="Search name, brand, ID…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </label>
        <select className="field" value={category} onChange={(e) => setCategory(e.target.value as Category | "all")} aria-label="Category">
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="field" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
          <option value="newest">Newest arrivals</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
        </select>
        <select className="field" value={status} onChange={(e) => setStatus(e.target.value as Status | "all")} aria-label="Availability">
          <option value="all">All items</option><option value="available">Available</option><option value="sold">Sold out</option>
        </select>
      </div>
      <ProductGrid items={items} />
    </>
  );
}
