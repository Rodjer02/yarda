import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/menu_photos/**", search: "" },
      { pathname: "/menu_photos/**", search: "?v=4" },
      { pathname: "/dishes/**", search: "" },
    ],
  },
};

export default nextConfig;
