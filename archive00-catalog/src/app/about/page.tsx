import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (<div className="mx-auto max-w-6xl px-4 py-8"><h1 className="font-display text-5xl">ABOUT</h1>
    <p className="mt-4 max-w-xl text-silver">{site.name} is an independent archive of curated secondhand Y2K, vintage and underground streetwear. Every garment is a one-of-one piece, hand-picked, so when it’s gone, it’s gone. Replace this text with your story.</p></div>);
}
