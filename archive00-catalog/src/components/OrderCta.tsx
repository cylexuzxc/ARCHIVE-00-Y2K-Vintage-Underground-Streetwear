import { site } from "@/config/site";

export function OrderCta() {
  return (
    <div className="my-10 border border-crimson bg-gradient-to-b from-[#1a0a0c] to-jet px-4 py-9 text-center">
      <h3 className="mb-4 font-cond text-2xl font-medium uppercase tracking-wide sm:text-3xl">Found your piece? Screenshot it &amp; send us a DM.</h3>
      <div className="flex flex-wrap justify-center gap-2.5">
        <a className="btn" target="_blank" rel="noopener noreferrer" href={site.social.instagram}>Instagram</a>
        <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer" href={site.social.facebook}>Facebook</a>
      </div>
    </div>
  );
}
