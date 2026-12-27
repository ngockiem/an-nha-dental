import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '*.run.app',
    'ais-dev-nvqkgrruhdb565kiqq46ub-89575606403.asia-northeast1.run.app',
    'ais-pre-nvqkgrruhdb565kiqq46ub-89575606403.asia-northeast1.run.app',
  ],
  ...(isGitHubPages
    ? {
        output: 'export',
        trailingSlash: true,
        images: {
          loader: 'custom',
          loaderFile: './lib/imageLoader.ts',
        },
      }
    : {
        images: {
          unoptimized: false,
          formats: ['image/avif', 'image/webp'],
          qualities: [75, 82, 85],
          deviceSizes: [640, 750, 828, 1080, 1200, 1920],
          imageSizes: [64, 96, 128, 256, 384],
          minimumCacheTTL: 60 * 60 * 24 * 30,
        },
      }),
};

export default nextConfig;
