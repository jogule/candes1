/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static exports if needed for S3 deployment (optional)
  // output: 'export',
  
  // Disable ESLint during builds (warnings don't block deployment)
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Optimize for production
  compress: true,
  
  // Enable experimental features for better performance
  // experimental: {
  //   optimizeCss: true,
  // },
  
  // Image optimization settings
  images: {
    // Allow images from Unsplash for our professional images
    domains: [
      'images.unsplash.com',
      'source.unsplash.com',
      'picsum.photos'
    ],
    // Enable image optimization
    unoptimized: false,
  },
  
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
  
  // Environment variables that should be available on the client side
  env: {
    CUSTOM_KEY: 'candes-dev-production',
  },
};

module.exports = nextConfig;
