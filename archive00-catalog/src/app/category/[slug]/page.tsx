import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { HowToOrder } from "@/components/HowToOrder";
import { products } from "@/data/products";
import { CATEGORY_GROUPS } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CATEGORY_GROUPS).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: CATEGORY_GROUPS[slug]?.label };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const group = CATEGORY_GROUPS[slug];
  if (!group) notFound();
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-6"><h1 className="font-display text-5xl uppercase">{group.label}</h1>
        <Catalog products={products.filter((p) => group.categories.includes(p.category))} /></div>
      <HowToOrder />
    </>
  );
}
