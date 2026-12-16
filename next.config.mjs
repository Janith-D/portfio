
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["lucide-react"],

  // Generate static website files
  output: "export",

  // GitHub repository URL path
  basePath: "/portfolio",

  // Generate index.html inside each route folder
  trailingSlash: true,

  // Disable Next.js server-side image optimization
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
