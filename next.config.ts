import type { NextConfig } from 'next';

// GITHUB_PAGES=/nombre-del-repo genera el sitio estático en /out, servido desde esa carpeta.
const base = process.env.GITHUB_PAGES;

const config: NextConfig = {
  ...(base && { output: 'export', basePath: base, trailingSlash: true }),
  env: { NEXT_PUBLIC_BASE: base ?? '' },
  poweredByHeader: false,
  turbopack: { root: __dirname },
  images: { unoptimized: !!base, formats: ['image/avif', 'image/webp'], qualities: [75, 82] },
};

export default config;
