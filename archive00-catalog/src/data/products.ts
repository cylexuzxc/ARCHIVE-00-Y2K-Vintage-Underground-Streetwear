import type { Product } from "@/types/product";

/**
 * INVENTORY: add, edit or remove products here.
 * When a piece sells, change its `status` to "sold" — the whole site updates automatically.
 */
export const products: Product[] = [
  {
    id: "A001", name: "Mac Cari Jeanswear Big Pocket Baggy Jeans", brand: "Mac Cari", category: "Baggy Pants",
    price: 2600, size: "36", measurements: "36 / 43.5 / 16 / 14 in · Adjustable hem with laces", condition: "Signs of usage",
    description: "Black baggy jeans with white contrast stitching, oversized double-stitched back pockets and an adjustable laced hem. Faded wear at the knees.",
    images: ["/products/a001-1.jpg", "/products/a001-2.jpg"], status: "available", featured: true, newArrival: true, rare: true,
  },
  {
    id: "A002", name: "Y2K Ecko Red Double Big Pocket Baggy Jeans", brand: "Ecko Red", category: "Baggy Pants",
    price: 2600, size: "34", measurements: "34 / 43 / 15 / 13 in", condition: "Signs of usage",
    description: "Y2K medium-wash baggy jeans with huge double back pockets, red stitch accents and a wide leg.",
    images: ["/products/a002-1.jpg", "/products/a002-2.jpg"], status: "available", newArrival: true,
  },
  {
    id: "A003", name: "Insomnia Zip Hoodie", brand: "Insomnia", category: "Hoodies",
    price: 1600, size: "27 × 24", measurements: "27 × 24 in", condition: "See photos",
    description: "Washed cream full-zip hoodie with tribal graphics on the sleeves and a rhinestone winged cross on the chest.",
    images: ["/products/a003-1.jpg", "/products/a003-2.jpg"], status: "available", newArrival: true,
  },
  {
    id: "A004", name: "Rawstate Winged Y2K Tee", brand: "Rawstate", category: "Graphic Tees",
    price: 2500, size: "30 × 21", measurements: "30 × 21 in", condition: "See photos",
    description: "White burnout-style tee with a large winged cross back print, small cross on the chest and Redemption / Salvation text.",
    images: ["/products/a004-1.jpg", "/products/a004-2.jpg"], status: "available", featured: true, newArrival: true, rare: true,
  },
];
