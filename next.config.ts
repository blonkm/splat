import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
  async redirects() {
    return [
      {
        source: '/maintenance',
        destination: '/',
        permanent: false,
        // Only redirect if maintenance mode is not active
        missing: [
          {
            type: 'env',
            key: 'NEXT_PUBLIC_MAINTENANCE_MODE',
            value: 'true',
          },
        ],
      },
    ]
  },
};

export default nextConfig;
