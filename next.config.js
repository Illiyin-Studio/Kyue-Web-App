/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    includePaths: ['./src'],
    prependData: `@import "src/styles/_init.scss";`,
  }
}

module.exports = nextConfig
