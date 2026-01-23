/** @type {import('next').NextConfig} */

// For GitHub Pages deployment
// Set NEXT_PUBLIC_BASE_PATH=/repo-name for project pages
// Leave empty for user pages (username.github.io)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  transpilePackages: ['@ko-skills/shared'],
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: basePath,
  assetPrefix: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig;

