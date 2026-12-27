import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { cities } from "@/content/cities";
import { services } from "@/content/services";
import { branches, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/edelmetalen-verkopen/", "/over-ons/", "/werkwijze/", "/taxatie-aan-huis/", "/inkoop-per-post/", "/contact/", "/locatie/", "/goud-verkopen-in-uw-regio/", "/kennisbank/",
    ...Object.values(branches).map((b) => b.path),
    ...services.map((s) => `/${s.path}/`),
    ...cities.map((c) => c.path),
    ...articles.map((a) => `/kennisbank/${a.slug}/`),
    "/privacyverklaring/", "/algemene-voorwaarden/",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
