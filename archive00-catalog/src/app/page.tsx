import Link from "next/link";
import { HowToOrder } from "@/components/HowToOrder";
import { ProductGrid } from "@/components/ProductCard";
import { site } from "@/config/site";
import { products } from "@/data/products";
import { isSold } from "@/lib/products";

const COLLECTIONS = [["JACKETS", "jackets"], ["GRAPHIC TEES", "tees"], ["BAGGY PANTS", "pants"], ["JORTS", "jorts"], ["ACCESSORIES", "accessories"]] as const;

export default function Home() {
  const live = products.filter((p) => !isSold(p));
  return (
    <>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_70%_20%,#3a0d11,transparent_55%),linear-gradient(160deg,#151515,#090909)] px-4 py-10">
        <span aria-hidden className="absolute -right-[4%] top-[2%] text-[min(70vw,520px)] leading-none text-white/[.03]">✠</span>
        <div className="relative mx-auto w-full max-w-6xl">
          <h1 className="mb-3.5 font-display text-[clamp(52px,14vw,150px)] leading-[.88] [text-shadow:3px_3px_0_#8E2028]">NOT MADE<br />FOR EVERYONE.</h1>
          <p className="mb-5 max-w-md text-silver">{site.tagline}</p>
          <Link href="/shop/" className="btn">Explore the collection</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4"><h2 className="h-section">NEW ARRIVALS</h2><ProductGrid items={live.filter((p) => p.newArrival).slice(0, 4)} /></section>
      <section className="mx-auto max-w-6xl px-4"><h2 className="h-section">COLLECTIONS</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {COLLECTIONS.map(([label, slug]) => (
            <Link key={slug} href={`/category/${slug}/`} className="relative flex aspect-[3/4] items-end overflow-hidden border border-line bg-charcoal p-3 font-display text-3xl hover:border-crimson">
              <span aria-hidden className="absolute -right-[6%] -top-[8%] text-[150px] text-white/[.04]">✠</span>{label}
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4"><h2 className="h-section">FEATURED PIECES</h2><ProductGrid items={live.filter((p) => p.featured).slice(0, 4)} /></section>
      <HowToOrder />
    </>
  );
}
