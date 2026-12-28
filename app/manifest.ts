import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Lakshan",
    description: "Lak Soya soya meat, noodles, spices and tea from Sri Lanka.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0b3d2e",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
