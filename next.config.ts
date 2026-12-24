import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The circular "N" badge bottom-left in local dev is Next's own dev-mode
  // build indicator — framework chrome, not part of this site, and it never
  // ships to production regardless. Turned off anyway: on this page it sits
  // directly over the rail's real CTA button and reads as a design bug.
  devIndicators: false,
  // 3D prayer garden (Intensi Doa) is its own Vercel project, served under /intensidoa.
  async rewrites() {
    const garden = "https://ruang-iman-intensidoa.vercel.app";
    return {
      beforeFiles: [
        { source: "/intensidoa", destination: `${garden}/intensidoa` },
        { source: "/intensidoa/:path+", destination: `${garden}/intensidoa/:path+` },
      ],
    };
  },
  // Images, video and audio in /public have fixed names, so the default
  // `max-age=0` makes every return visit re-check each file. A day of caching
  // (and a week of serve-stale-while-refreshing) keeps repeat visits fast while a
  // replaced file still shows up within a day.
  async headers() {
    return [
      {
        source: "/:path*.(png|jpg|jpeg|webp|avif|svg|ico|mp4|webm|mp3|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      // Blog cover images live in the app's Supabase Storage bucket.
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default nextConfig;
