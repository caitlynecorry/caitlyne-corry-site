/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.caitlynecorry.com" },
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
    ],
  },
  experimental: {
    serverActions: { bodySizeLimit: "2mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    // Legacy breathwork-era URLs consolidate into the new structure.
    return [
      { source: "/the-work", destination: "/work/private", permanent: true },
      { source: "/breathwork", destination: "/work/private", permanent: true },
      { source: "/offerings", destination: "/work/private", permanent: true },
      { source: "/online-breathwork", destination: "/work/private", permanent: true },
      { source: "/seattle-breathwork", destination: "/work/private", permanent: true },
      { source: "/events", destination: "/work/private", permanent: true },
      { source: "/live-stream", destination: "/work/private", permanent: true },
      { source: "/journal", destination: "/writing", permanent: true },
      { source: "/journal/:path*", destination: "/writing/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
