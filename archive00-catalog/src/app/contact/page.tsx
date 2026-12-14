import type { Metadata } from "next";
import { OrderCta } from "@/components/OrderCta";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (<div className="mx-auto max-w-6xl px-4 py-8"><h1 className="font-display text-5xl">CONTACT</h1>
    <p className="mt-4 max-w-xl text-silver">We take orders through DMs. Send us the screenshot of your piece and we’ll confirm availability, payment and shipping personally.</p><OrderCta /></div>);
}
