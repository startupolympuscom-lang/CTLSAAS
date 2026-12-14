/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/product", destination: "/services", permanent: true },
      { source: "/services/autoindex", destination: "/services/indexation-documents", permanent: true },
      { source: "/blog", destination: "/actualites", permanent: true },
      { source: "/corp-digital-transformation", destination: "/services", permanent: true },
      { source: "/csr", destination: "/about", permanent: true },
      { source: "/services/ateliers", destination: "/ateliers", permanent: true },
    ]
  },
}

export default nextConfig
