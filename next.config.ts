import type { NextConfig } from 'next';
const config: NextConfig = {
  // exceljs 하위 unzipper의 선택 의존성(@aws-sdk/client-s3)을 번들러가 해석하지 않게 한다.
  serverExternalPackages: ['pg', 'bcryptjs', 'pdfkit', 'exceljs'],
  outputFileTracingIncludes: {
    '/api/uses/**': ['./assets/fonts/**/*', './node_modules/pdfkit/js/**/*'],
    '/api/statements/**': ['./assets/fonts/**/*', './node_modules/pdfkit/js/**/*'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};
export default config;
