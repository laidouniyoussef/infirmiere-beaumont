/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Désactiver les fonctionnalités incompatibles avec l'export statique
  trailingSlash: false,
  // S'assurer que tous les chemins sont relatifs
  basePath: '',
  assetPrefix: '',
}

module.exports = nextConfig
