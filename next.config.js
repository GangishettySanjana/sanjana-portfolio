/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/recruiters', destination: '/', permanent: true }]
  },
  images: {
    domains: ['gangishetty.framer.website'],
  },
}

module.exports = nextConfig
