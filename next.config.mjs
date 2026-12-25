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
    // The site is a single page; every former page folds into it.
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/work/private", destination: "/", permanent: true },
      { source: "/the-work", destination: "/", permanent: true },
      { source: "/breathwork", destination: "/", permanent: true },
      { source: "/offerings", destination: "/", permanent: true },
      { source: "/online-breathwork", destination: "/", permanent: true },
      { source: "/seattle-breathwork", destination: "/", permanent: true },
      { source: "/events", destination: "/", permanent: true },
      { source: "/live-stream", destination: "/", permanent: true },
      { source: "/journal", destination: "/writing", permanent: true },
      { source: "/journal/:path*", destination: "/writing/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
