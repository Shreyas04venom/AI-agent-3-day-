/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Reduce memory usage
    optimizeCss: true,
    // Reduce memory usage during builds
    memoryBasedWorkersCount: true,
  },
  // Reduce memory usage during development
  webpack: (config, { dev, isServer }) => {
    // Disable webpack caching to prevent array buffer allocation failures
    config.cache = false;
    
    if (dev && !isServer) {
      // Reduce memory usage in development
      config.optimization.runtimeChunk = false;
      config.optimization.splitChunks = {
        cacheGroups: {
          default: false,
        },
      };
      
      // Set memory limits for webpack
      config.performance = {
        hints: false,
        maxEntrypointSize: 512000,
        maxAssetSize: 512000
      };
    }
    
    return config;
  },
  // Memory optimization is handled through webpack configuration
}

export default nextConfig
