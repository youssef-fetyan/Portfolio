import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/ar', destination: '/', permanent: true },
      { source: '/client', destination: '/', permanent: true },
      { source: '/en/client', destination: '/', permanent: true },
      { source: '/ar/client', destination: '/', permanent: true },
      { source: '/en/work/:slug', destination: '/work/:slug', permanent: true },
      { source: '/ar/work/:slug', destination: '/work/:slug', permanent: true },
      { source: '/en/client/work/:slug', destination: '/work/:slug', permanent: true },
      { source: '/ar/client/work/:slug', destination: '/work/:slug', permanent: true },
    ];
  },
};

export default nextConfig;
