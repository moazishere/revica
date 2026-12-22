import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // old single-page anchors people may have bookmarked or shared
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/services/ai-agents', destination: '/services/ai-systems', permanent: true },
    ]
  },
}

export default nextConfig
