/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Disable server-side features for static export
  trailingSlash: true,
  // Optional: Add base path if deploying to a subdirectory
  basePath: '/pyraflow',
  assetPrefix: '/pyraflow/',
}

module.exports = nextConfig
