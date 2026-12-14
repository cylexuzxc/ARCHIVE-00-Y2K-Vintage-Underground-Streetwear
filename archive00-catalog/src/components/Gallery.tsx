"use client";
import { useState } from "react";
import { Badges } from "@/components/Badges";
import { isSold } from "@/lib/products";
import type { Product } from "@/types/product";

/** Image gallery sized so the photo + key details fit in one phone screenshot. */
export function Gallery({ product: p }: { product: Product }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.images[i]} alt={p.name} className={`mx-auto block max-h-[58vh] w-full object-contain lg:max-h-[78vh] ${isSold(p) ? "brightness-50 grayscale" : ""}`} />
        <Badges product={p} />
      </div>
      {p.images.length > 1 && (
        <div className="mt-1.5 flex gap-1.5">
          {p.images.map((src, n) => (
            <button key={src} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`}
              className={`border ${n === i ? "border-crimson" : "border-line opacity-60"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-20 w-16 object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
