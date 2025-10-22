import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for Hostinger deployment
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Configure asset prefix if using custom domain
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://yourdomain.com' : '',
};

export default nextConfig;
