import Link from "next/link";

export default function NotFound() {
  return (<div className="px-4 py-24 text-center"><h1 className="font-display text-6xl">NOT FOUND</h1><p className="my-4 text-mute">This piece or page doesn’t exist.</p><Link href="/shop/" className="btn">Back to shop</Link></div>);
}
