import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/products", "/soya-meat", "/contact"].map((path) => ({ url: abs(path) }));
}
