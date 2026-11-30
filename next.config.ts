import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.PET_NIKA_STATIC_EXPORT === '1' ? { output: 'export' as const } : {}),
};
export default nextConfig;
