export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Metti Law Firm",
    short_name: "Metti Law Firm",
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8f4ec",
    theme_color: "#07111f",
    icons: [
      { src: "/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
