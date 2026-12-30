/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages Functions handles route.ts separately from the exported React pages.
  ...(process.env.CF_PAGES === "1" && { output: "export", pageExtensions: ["tsx", "jsx"] }),
  images: { unoptimized: true }
};

export default nextConfig;
