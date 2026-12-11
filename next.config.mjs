/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site, deploys to GitHub Pages
  images: { unoptimized: true },
};
export default nextConfig;
