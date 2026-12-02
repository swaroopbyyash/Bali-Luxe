import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(images|assets)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/our-villas-new', destination: '/our-villas', permanent: true },
      { source: '/about', destination: '/about-us', permanent: true },
      { source: '/villas', destination: '/our-villas', permanent: true },
      { source: '/sales', destination: '/villas-for-sale', permanent: true },
      { source: '/blogs', destination: '/blog', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/home', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
