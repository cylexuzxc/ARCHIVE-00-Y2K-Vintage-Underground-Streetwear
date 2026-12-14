import { OrderCta } from "@/components/OrderCta";

const STEPS = [
  ["BROWSE", "Find the piece you want."],
  ["SCREENSHOT", "Take a screenshot of the product."],
  ["SEND", "DM us the screenshot on Instagram or Facebook."],
  ["CONFIRM", "We’ll personally assist you with your order."],
] as const;

export function HowToOrder() {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <h2 className="h-section">HOW TO ORDER</h2>
      <ol className="grid gap-2.5 sm:grid-cols-4">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="border border-line bg-charcoal p-5">
            <span className="font-display text-5xl leading-none text-crimson">0{i + 1}</span>
            <b className="mt-1 block font-cond text-lg tracking-widest">{title}</b>
            <p className="text-sm text-mute">{text}</p>
          </li>
        ))}
      </ol>
      <OrderCta />
    </section>
  );
}
