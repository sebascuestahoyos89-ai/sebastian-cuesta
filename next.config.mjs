/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      {
        source: "/projects/enzyme-engineering-biosynthesis",
        destination: "/research#biocatalysis",
        permanent: true,
      },
      {
        source: "/projects/computational-ai-drug-discovery",
        destination: "/research#computational",
        permanent: true,
      },
      {
        source: "/projects/molecular-mechanisms-reactivity",
        destination: "/research#mechanisms",
        permanent: true,
      },
      {
        source: "/projects/membrane-proteins-nutrient-acquisition",
        destination: "/research#current-research",
        permanent: true,
      },
      { source: "/projects/:slug", destination: "/research", permanent: true },
      { source: "/projects", destination: "/research", permanent: true },
      { source: "/contact", destination: "/collaborate", permanent: true },
    ];
  },
};
export default nextConfig;
