/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async rewrites() {
    // The landing page is the front door; its buttons open /dashboard.
    return { beforeFiles: [{ source: "/", destination: "/landing/index.html" }] };
  },
};

export default nextConfig;
