/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  async rewrites() {
    return ["", "/about", "/research", "/publications", "/collaborate", "/outreach", "/notes"].map(
      (path) => ({ source: path || "/", destination: "/en" + path }),
    );
  },
  async redirects() {
    const redirects = [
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
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
      ...redirects,
      ...redirects.map((rule) => ({
        ...rule,
        source: "/es" + rule.source,
        destination: "/es" + rule.destination,
      })),
    ];
  },
};
export default nextConfig;
