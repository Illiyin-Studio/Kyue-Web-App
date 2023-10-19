const path = require('path'); // Import the path module
/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    includePaths: ['./src'],
    prependData: `@import "src/styles/_init.scss";`,
  },
  reactStrictMode: true,
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'api.kyue.app'],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      use: ['@svgr/webpack'],
    })
    // Define an alias for the 'public' directory
    config.resolve.alias['@public'] = path.join(__dirname, 'public');
    
    return config
  },
}

module.exports = nextConfig
