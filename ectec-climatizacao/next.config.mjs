/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};
// GitHub Pages: site estático, publicado em uma subpasta (ver .github/workflows/pages.yml).
const basePath = process.env.PAGES_BASE_PATH;
export default basePath
  ? { output: 'export', basePath, trailingSlash: true, poweredByHeader: false }
  : nextConfig;
