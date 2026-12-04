const { withPostHogConfig } = require('@posthog/nextjs-config');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output standalone build for Docker deployments
  output: 'standalone',
  // Enable Turbopack (default in Next.js 16)
  turbopack: {},
  // Keep webpack config for fallback compatibility
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });
    return config;
  },
};

module.exports =
  process.env.POSTHOG_API_KEY && process.env.POSTHOG_PROJECT_ID
    ? withPostHogConfig(nextConfig, {
        personalApiKey: process.env.POSTHOG_API_KEY,
        envId: process.env.POSTHOG_PROJECT_ID,
        host: 'https://us.posthog.com',
        sourcemaps: {
          enabled: true,
          deleteAfterUpload: true,
        },
      })
    : nextConfig;