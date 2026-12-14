import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { HowToOrder } from "@/components/HowToOrder";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "New Arrivals" };

export default function NewArrivalsPage() {
  return (<><div className="mx-auto max-w-6xl px-4 pt-6"><h1 className="font-display text-5xl">NEW ARRIVALS</h1><Catalog products={products.filter((p) => p.newArrival)} initialStatus="available" /></div><HowToOrder /></>);
}
