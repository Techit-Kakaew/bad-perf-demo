/** @type {import('next').NextConfig} */
const nextConfig = {
  // ❌ BAD: Disables all Next.js image optimisation — full-res images served as-is
  images: {
    unoptimized: true,
  },

  // ❌ BAD: Disables gzip/brotli compression — every asset transfered at full size
  compress: false,
}

module.exports = nextConfig
