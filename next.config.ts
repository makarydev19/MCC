import type { NextConfig } from 'next';
import { REMOTE_IMAGE_HOSTS } from './src/libs/imageHosts';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: REMOTE_IMAGE_HOSTS.map((hostname) => ({
      protocol: 'https' as const,
      hostname,
      pathname: '/**',
    })),
    qualities: [70, 80],
  },
};

export default nextConfig;
