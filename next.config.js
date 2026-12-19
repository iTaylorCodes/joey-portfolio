/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build the site as plain static files (in `out/`) for GitHub Pages.
  output: 'export',
  images: {
    // GitHub Pages has no image server, so images are served as-is.
    unoptimized: true,
  },
}

module.exports = nextConfig
