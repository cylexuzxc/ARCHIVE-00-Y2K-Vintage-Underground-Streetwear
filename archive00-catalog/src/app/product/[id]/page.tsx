import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/Badges";
import { Gallery } from "@/components/Gallery";
import { site } from "@/config/site";
import { products } from "@/data/products";
import { formatPrice, getProduct, isSold } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  return p ? { title: p.name, description: `${p.brand} · Size ${p.size} · ${formatPrice(p.price)}. ${p.description}`, openGraph: { images: [p.images[0]] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  const sold = isSold(p);
  const rows: [string, React.ReactNode][] = [["Product ID", p.id], ["Size", p.size], ["Condition", p.condition], ["Status", <StatusBadge key="s" product={p} />], ["Measurements", p.measurements]];
  return (
    <div className="mx-auto max-w-6xl px-4">
      <p className="mt-5 font-cond text-xs uppercase tracking-widest text-mute"><Link href="/shop/">Shop</Link> / {p.category}</p>
      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[1.1fr_1fr]">
        <Gallery product={p} />
        <div>
          <div className="font-cond uppercase tracking-widest text-mute">{p.brand}</div>
          <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{p.name}</h1>
          <div className="my-2 text-3xl font-semibold">{sold ? "SOLD" : formatPrice(p.price)}</div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-y border-line py-3">
            {rows.map(([k, v]) => (<div key={k} className="contents"><dt className="font-cond text-xs uppercase tracking-widest text-mute">{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <p className="my-3.5 text-silver">{p.description}</p>
          <div className="font-cond text-xs uppercase tracking-widest text-mute">{site.name} · One of one</div>
        </div>
      </div>
      <section className="my-7 border border-crimson bg-[#120a0b] p-5">
        <h2 className="font-display text-4xl">WANT THIS PIECE?</h2>
        <p className="text-silver">{sold ? "This piece is sold. Check the shop for similar finds." : "Screenshot this product and send it to us through Instagram DM to inquire."}</p>
        <div className="mt-3.5 flex flex-wrap gap-2.5">
          {sold ? <Link className="btn" href="/shop/">Back to shop</Link> : (<>
            <a className="btn" target="_blank" rel="noopener noreferrer" href={site.social.instagram}>Message us on Instagram</a>
            <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer" href={site.social.facebook}>Message us on Facebook</a></>)}
        </div>
      </section>
    </div>
  );
}
