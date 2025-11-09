import type { NextConfig } from "next";

const canvasStub = `${process.cwd().replace(/\\/g, "/")}/stubs/canvas.ts`;

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  turbopack: {
    resolveAlias: {
      canvas: canvasStub,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      canvas: canvasStub,
    };
    return config;
  },
};

export default nextConfig;
