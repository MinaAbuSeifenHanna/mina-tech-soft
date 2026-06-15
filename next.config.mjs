/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: ".next-final",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
