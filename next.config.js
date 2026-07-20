/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Remote screenshots/avatars can be added via the CMS; keep this list
    // narrow and explicit rather than wildcarding all hosts.
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
    ],
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  async rewrites() {
    // Next.js does not auto-serve a directory's index.html from /public the
    // way a static host does, so /admin and /admin/ need an explicit
    // rewrite to the Decap CMS entry point. (A redirect from /admin to
    // /admin/ was tried instead, but it fights with Next's own trailing-
    // slash normalization and causes an infinite redirect loop — rewriting
    // both forms directly avoids that entirely.)
    return [
      { source: '/admin', destination: '/admin/index.html' },
      { source: '/admin/', destination: '/admin/index.html' },
    ];
  },
};

module.exports = nextConfig;
