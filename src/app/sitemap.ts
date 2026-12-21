import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { destinationCountries } from "@/data/countries";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");

  const staticRoutes = [
    "/",
    "/tentang-kami",
    "/negara-tujuan",
    "/prosedur-penempatan",
    "/galeri",
    "/faq",
    "/kontak",
    "/kebijakan-privasi",
  ].map((path) => ({
    url: `${baseUrl}${path === "/" ? "" : path}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const countryRoutes = destinationCountries.map((country) => ({
    url: `${baseUrl}/negara-tujuan/${country.slug}`,
    lastModified: new Date(country.lastReviewedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...countryRoutes];
}
