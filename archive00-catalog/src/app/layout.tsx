import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Y2K & Underground Streetwear`, template: `%s — ${site.name}` },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#090909" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Pirata+One&family=Oswald:wght@500;700&family=Inter:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="overflow-hidden whitespace-nowrap bg-crimson py-1.5 font-cond text-xs tracking-widest">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((n) => <span key={n} className="px-8">{site.announcement}</span>)}
          </div>
        </div>
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
