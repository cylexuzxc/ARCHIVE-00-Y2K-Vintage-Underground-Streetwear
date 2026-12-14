import Link from "next/link";
import { Badges } from "@/components/Badges";
import { formatPrice, isSold } from "@/lib/products";
import type { Product } from "@/types/product";

export function ProductCard({ product: p }: { product: Product }) {
  const sold = isSold(p);
  return (
    <Link href={`/product/${p.id}/`} className="group relative block bg-charcoal">
      <div className="aspect-[4/5] overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.images[0]} alt={p.name} loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${sold ? "brightness-50 grayscale" : ""}`} />
      </div>
      <Badges product={p} />
      <div className="p-2.5 pb-3.5">
        <b className="block font-cond text-sm font-medium uppercase tracking-wide">{p.name}</b>
        <small className="text-mute">{p.brand} · Size {p.size}</small>
        <div className="mt-1 font-semibold">{sold ? "SOLD" : formatPrice(p.price)}</div>
      </div>
    </Link>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <p className="py-14 text-center text-mute">No pieces found.</p>;
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
