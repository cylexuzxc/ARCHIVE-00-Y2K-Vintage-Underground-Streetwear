"use client";
import Link from "next/link";
import { useState } from "react";
import { Instagram, LayoutGrid, Menu, X } from "lucide-react";
import { site } from "@/config/site";

const NAV = [
  ["Home", "/"], ["New Arrivals", "/new-arrivals/"], ["Shop All", "/shop/"], ["Jackets", "/category/jackets/"],
  ["Tops", "/category/tops/"], ["Bottoms", "/category/bottoms/"], ["Accessories", "/category/accessories/"], ["About", "/about/"], ["Contact", "/contact/"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-jet/95 backdrop-blur" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <Link href="/" className="font-display text-3xl leading-none">{site.name}</Link>
        <nav className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-3.5 border-b border-line bg-jet p-4 font-cond text-[13px] uppercase tracking-widest lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0`}>
          {NAV.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="hover:text-crimson">{label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
          <Link href="/shop/" aria-label="Catalog"><LayoutGrid className="h-5 w-5" /></Link>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>
    </header>
  );
}
