/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Disable image optimization for ICO files
    unoptimized: true,
    remotePatterns: [],
  },
  // Prevent favicon.ico processing
  webpack: (config) => {
    config.module.rules.push({
      test: /\.ico$/,
      type: 'asset/resource'
    });
    return config;
  }
};

export default nextConfig;