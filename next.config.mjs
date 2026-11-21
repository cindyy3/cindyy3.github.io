/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain static files in ./out so GitHub Pages can host them
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
