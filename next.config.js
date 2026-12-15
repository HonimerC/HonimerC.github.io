/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true,
  },
  output: 'export',
  trailingSlash: true,
  // GitHub Pages (tonalisimo.github.io) no necesita basePath
  // assetPrefix: undefined, // Comentar si usas tonalisimo.github.io
}

module.exports = nextConfig