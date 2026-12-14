/** Static export: deploy the `out/` folder to any host (Netlify, Vercel, GitHub Pages, cPanel). */
const nextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };
export default nextConfig;
