import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { HowToOrder } from "@/components/HowToOrder";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Shop All" };

export default function ShopPage() {
  return (<><div className="mx-auto max-w-6xl px-4 pt-6"><h1 className="font-display text-5xl">SHOP ALL</h1><Catalog products={products} /></div><HowToOrder /></>);
}
