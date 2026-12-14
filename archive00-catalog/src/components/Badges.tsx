import { isSold } from "@/lib/products";
import type { Product } from "@/types/product";

export function StatusBadge({ product }: { product: Product }) {
  return isSold(product)
    ? <span className="badge border border-bone bg-black text-bone">SOLD</span>
    : <span className="badge bg-[#0d2a14] text-[#7be08f]">AVAILABLE</span>;
}

export function Badges({ product }: { product: Product }) {
  const sold = isSold(product);
  return (
    <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
      <StatusBadge product={product} />
      {!sold && product.newArrival && <span className="badge bg-bone text-jet">NEW ARRIVAL</span>}
      {!sold && product.rare && <span className="badge bg-crimson text-bone">RARE FIND</span>}
      {!sold && product.limited && <span className="badge bg-crimson text-bone">LIMITED PIECE</span>}
    </div>
  );
}
