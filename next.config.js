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
    domains: ['localhost', 'api.kyue.app', 'staging-api.kyue.app'],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      use: ['@svgr/webpack'],
    })
    return config
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production"
  },
}

module.exports = nextConfig
