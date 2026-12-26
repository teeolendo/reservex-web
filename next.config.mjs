const isDev = process.env.NODE_ENV === 'development';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static in production (any static host). Off in dev so the metadata image routes render.
  output: isDev ? undefined : 'export',
  // Emit out/labs/index.html (not out/labs.html) so /labs works on any static host without rewrites.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
