import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import type { JobListing } from "@/types/job";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetaInput): Metadata {
  const canonicalUrl = new URL(path, siteConfig.siteUrl).toString();
  const fullTitle =
    path === "/" ? `${title} | ${siteConfig.shortName}` : `${title} — ${siteConfig.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      locale: "id_ID",
      type: "website",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Emits Organization structured data ONLY when legal entity & SIP3MI are verified.
 * Never outputs fabricated legal details as structured data.
 */
export function getVerifiedOrganizationJsonLd(): Record<string, unknown> | null {
  if (
    siteConfig.verificationStatus !== "verified" ||
    !siteConfig.legalEntityName ||
    !siteConfig.legalitas.sip3miNumber ||
    !siteConfig.contact.address
  ) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalEntityName,
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: siteConfig.contact.city ?? undefined,
      addressCountry: "ID",
    },
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  };
}

/**
 * Emits JobPosting structured data ONLY for verified, active, non-preview job postings
 * with confirmed SIP2MI & validUntil dates (per Section G.3 & O).
 */
export function getVerifiedJobPostingJsonLd(
  job: JobListing
): Record<string, unknown> | null {
  if (
    siteConfig.verificationStatus !== "verified" ||
    !siteConfig.legalEntityName ||
    job.isReferencePreview ||
    job.publicationStatus !== "published" ||
    !job.sip2miNumber ||
    !job.validUntil
  ) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.publishedAt,
    validThrough: job.validUntil,
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.legalEntityName,
      sameAs: siteConfig.siteUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: job.country,
      },
    },
    ...(job.salary !== null
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: job.currency,
            value: {
              "@type": "QuantitativeValue",
              value: job.salary,
              unitText: "MONTH",
            },
          },
        }
      : {}),
  };
}
