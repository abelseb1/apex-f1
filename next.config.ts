import type { NextConfig } from "next";
import { readdirSync } from "node:fs";

// git archive omits the optional third-party imagery. Include only the
// public asset paths present at build time, never the files themselves.
const artwork = process.env.APEX_ARTWORK === "off" ? [] :
  readdirSync("public", { recursive: true, encoding: "utf8" })
    .map(name => "/" + name.replaceAll("\\", "/"))
    .filter(path => /^\/(?:f1-assets\/.*\.(?:png|webp)|f1-logo\.png|og\.png)$/.test(path));

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_APEX_ARTWORK: JSON.stringify(artwork) },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ]
  }
};

export default nextConfig;
