import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/photos", "/videos", "/about"];
  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.85,
  }));
}
