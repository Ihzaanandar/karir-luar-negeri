import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { getPublicJobs } from "@/data/jobs";
import { destinationCountries } from "@/data/countries";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");

  const staticRoutes = [
    "/",
    "/tentang-kami",
    "/lowongan",
    "/negara-tujuan",
    "/prosedur-penempatan",
    "/perlindungan-pmi",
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

  const jobRoutes = getPublicJobs().map((job) => ({
    url: `${baseUrl}/lowongan/${job.slug}`,
    lastModified: new Date(job.lastVerifiedAt),
    changeFrequency: "weekly" as const,
    priority: job.publicationStatus === "published" ? 0.8 : 0.4,
  }));

  const countryRoutes = destinationCountries.map((country) => ({
    url: `${baseUrl}/negara-tujuan/${country.slug}`,
    lastModified: new Date(country.lastReviewedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...jobRoutes, ...countryRoutes];
}
