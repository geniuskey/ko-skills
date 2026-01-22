/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  transpilePackages: ['@ko-skills/shared'],
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;

