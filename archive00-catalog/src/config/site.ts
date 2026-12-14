/** Edit brand details and social links here. */
export const site = {
  name: "ARCHIVE 00",
  tagline: "Curated Y2K, vintage and underground streetwear. Every piece has its own story.",
  /** Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages once you have your domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://archive00.pages.dev",
  social: {
    instagram: "https://www.instagram.com/grave_findss/",
    instagramHandle: "@grave_findss",
    facebook: "https://www.facebook.com/p/Omnes-Ivan-100026097619222/",
    /** Optional: add a TikTok link to show it in the footer. */
    tiktok: "",
  },
  announcement: "NEXT DROP COMING SOON — WATCH THIS SPACE.  ✠  SCREENSHOT IT & DM US TO ORDER.  ✠  ONE-OF-ONE PIECES ONLY.",
} as const;
