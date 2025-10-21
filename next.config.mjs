/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Prevent Node built-ins from being bundled into client code
    config.resolve.fallback = {
      fs: false,
      path: false,
      os: false,
      module: false
    };
    return config;
  }
};

export default nextConfig;
