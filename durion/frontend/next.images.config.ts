import type { Config } from 'next/config';

const config: Config = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: '*.vercel.app',
      },
      {
        protocol: 'https',
        hostname: 'durion.com',
      },
      {
        protocol: 'https',
        hostname: '*.durion.com',
      },
    ],
  },
};

export default config;
