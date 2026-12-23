/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    // The old hotel list is replaced by /stays
    return [{ source: '/hotels', destination: '/stays', permanent: false }];
  },
};

export default nextConfig;
