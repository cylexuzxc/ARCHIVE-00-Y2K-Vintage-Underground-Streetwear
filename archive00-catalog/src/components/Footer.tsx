import Link from "next/link";
import { site } from "@/config/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-charcoal px-4 pb-10 pt-9 text-sm text-silver">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-[2fr_1fr_1fr_1fr]">
        <div><div className="font-display text-4xl text-bone">{site.name}</div><p className="mt-1">{site.tagline}</p></div>
        <div className="space-y-1"><h4 className="mb-2 font-cond text-[13px] tracking-[.15em] text-mute">FOLLOW</h4>
          <a className="block" href={site.social.instagram} {...ext}>Instagram</a><a className="block" href={site.social.facebook} {...ext}>Facebook</a>{site.social.tiktok && <a className="block" href={site.social.tiktok} {...ext}>TikTok</a>}</div>
        <div className="space-y-1"><h4 className="mb-2 font-cond text-[13px] tracking-[.15em] text-mute">CONTACT</h4><a className="block" href={site.social.instagram} {...ext}>Instagram {site.social.instagramHandle}</a><a className="block" href={site.social.facebook} {...ext}>Facebook Messenger</a><Link className="block" href="/contact/">How to DM your order</Link></div>
        <div><h4 className="mb-2 font-cond text-[13px] tracking-[.15em] text-mute">SHIPPING</h4><p>Nationwide shipping. Payment &amp; shipping details are confirmed personally in DMs.</p></div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-xs text-mute">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
