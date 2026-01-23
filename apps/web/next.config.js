/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@ko-skills/shared'],
  images: {
    unoptimized: true,
  },
  // Enable standalone output for Docker deployments
  output: process.env.NEXT_PUBLIC_MODE === 'dynamic' ? 'standalone' : undefined,
};

module.exports = nextConfig;
