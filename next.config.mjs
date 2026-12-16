/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, { dev }) {
    // Avoid large persistent development caches on a nearly full disk.
    if (dev || process.env.LOW_DISK_BUILD === '1') config.cache = false;
    return config;
  },
};
export default nextConfig;
