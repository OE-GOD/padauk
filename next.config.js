/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Handle snarkjs and other crypto libraries
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        readline: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },
  // Enable experimental features for better performance
  experimental: {
    serverComponentsExternalPackages: ['snarkjs', 'circomlibjs'],
  },
};

module.exports = nextConfig;

