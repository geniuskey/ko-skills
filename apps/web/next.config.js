/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@ko-skills/shared'],
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
