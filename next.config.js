/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    // domains: [
    //   "http://127.0.0.1/kevin/api/uploads",
    //   "https://kevinroseinitiative.com/kevin/api",
    // ], // Add your domain here
    remotePatterns: [
      {
        protocol: "http",
        hostname: "http://127.0.0.1",
        port: "80",
        pathname: "/kevin/api/uploads", // Allow this specific path or use `*` for all
      },
    ],
  },
  output: "export",
  trailingSlash: true,
};

module.exports = nextConfig;
