import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "StellarScope — Stellar Ecosystem Explorer",
    short_name: "StellarScope",
    description:
      "Explore Stellar ecosystem projects through a searchable directory and snapshot-based analytics.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#080d19",
    theme_color: "#080d19",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
