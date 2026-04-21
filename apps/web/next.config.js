/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/config', '@repo/database', '@repo/rbac'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3002/api/:path*',
      },
    ]
  },
}

module.exports = nextConfig