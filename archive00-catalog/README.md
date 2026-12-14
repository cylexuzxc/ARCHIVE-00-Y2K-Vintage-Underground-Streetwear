# ARCHIVE 00: Y2K / Underground Streetwear Catalog

Next.js 16 (App Router) · TypeScript · Tailwind CSS · Lucide icons. Static site: **no login, cart or checkout**. Customers browse, screenshot a piece and DM it to you.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out (upload to any host)
```

## What to edit
| File | Purpose |
|---|---|
| `src/config/site.ts` | Brand name, tagline, email, **Instagram / Facebook / TikTok links** |
| `src/data/products.ts` | **Inventory.** Add, edit or remove products. Set `status: "sold"` when a piece sells; badges, prices and buttons update everywhere |
| `public/products/` | Product photos (~720px wide JPG). Reference them as `/products/your-file.jpg` |
| `tailwind.config.ts` | Colour palette and fonts |

## Structure
```
src/app          routes: /, /shop, /new-arrivals, /category/[slug], /product/[id], /about, /contact
src/components   Header, Footer, ProductCard, Catalog (search/filter/sort), Gallery, HowToOrder
src/lib          filtering, sorting, price formatting
src/types        Product type
```

## Adding a product
Copy an entry in `products.ts`, give it a new unique `id`, add its photos to `public/products/`, save. Every product page is generated at build time.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo (or use Direct Upload with the `out` folder after `npm run build`).
2. Cloudflare Pages → Create project → connect the repo, then set:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable:** `NODE_VERSION` = `22` (`.node-version` also sets this)
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your final domain so link previews use the right address.
