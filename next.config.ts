import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tgzwadnoqfxawrtuwndv.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/Ejercicios/**',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
