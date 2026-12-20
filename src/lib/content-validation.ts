import type { JobListing } from "@/types/job";
import type { DestinationCountry } from "@/types/country";
import type { GalleryItem } from "@/types/gallery";
import type { SiteConfig } from "@/types/company";
import { normalizeWhatsAppNumber } from "@/lib/whatsapp";

export interface ValidationIssue {
  level: "error" | "warning";
  code: string;
  message: string;
}

export function validateLocalContent(params: {
  siteConfig: SiteConfig;
  jobs: JobListing[];
  countries: DestinationCountry[];
  gallery: GalleryItem[];
  referenceDate?: string;
}): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const today = params.referenceDate ?? new Date().toISOString().slice(0, 10);

  // 1. Check duplicate country slugs
  const countrySlugs = new Set<string>();
  for (const country of params.countries) {
    if (countrySlugs.has(country.slug)) {
      issues.push({
        level: "error",
        code: "DUPLICATE_COUNTRY_SLUG",
        message: `Slug negara duplikat ditemukan: "${country.slug}"`,
      });
    }
    countrySlugs.add(country.slug);
  }

  // 2. Check jobs integrity
  const jobSlugs = new Set<string>();
  const jobIds = new Set<string>();
  for (const job of params.jobs) {
    if (jobIds.has(job.id)) {
      issues.push({
        level: "error",
        code: "DUPLICATE_JOB_ID",
        message: `ID lowongan duplikat: "${job.id}"`,
      });
    }
    jobIds.add(job.id);

    if (jobSlugs.has(job.slug)) {
      issues.push({
        level: "error",
        code: "DUPLICATE_JOB_SLUG",
        message: `Slug lowongan duplikat: "${job.slug}"`,
      });
    }
    jobSlugs.add(job.slug);

    if (!countrySlugs.has(job.countrySlug)) {
      issues.push({
        level: "error",
        code: "INVALID_JOB_COUNTRY",
        message: `Lowongan "${job.slug}" merujuk countrySlug tidak dikenal: "${job.countrySlug}"`,
      });
    }

    if (job.publicationStatus === "published") {
      if (!job.title || !job.description || job.responsibilities.length === 0) {
        issues.push({
          level: "error",
          code: "MISSING_REQUIRED_JOB_FIELDS",
          message: `Lowongan published "${job.slug}" belum memiliki field wajib lengkap.`,
        });
      }
      if (job.validUntil < today) {
        issues.push({
          level: "error",
          code: "EXPIRED_ACTIVE_JOB",
          message: `Lowongan published "${job.slug}" memiliki validUntil (${job.validUntil}) yang sudah lewat terhadap ${today}. Perbarui status menjadi "expired" atau perpanjang masa berlaku.`,
        });
      }
    }

    if (job.publicationStatus === "expired" && job.validUntil >= today) {
      issues.push({
        level: "warning",
        code: "EXPIRED_STATUS_FUTURE_DATE",
        message: `Lowongan "${job.slug}" berstatus expired tetapi validUntil (${job.validUntil}) belum melewati ${today}.`,
      });
    }

    if (job.isReferencePreview) {
      issues.push({
        level: "warning",
        code: "PREVIEW_JOB_PRESENT",
        message: `Lowongan "${job.slug}" masih bertanda isReferencePreview=true (menunggu nomor SIP2MI resmi).`,
      });
    }
  }

  // 3. Check gallery integrity
  for (const item of params.gallery) {
    if (!item.isAuthenticCompanyDoc || !item.consentObtained) {
      issues.push({
        level: "error",
        code: "UNVERIFIED_GALLERY_ITEM",
        message: `Item galeri "${item.id}" belum berstatus dokumentasi asli atau belum memiliki persetujuan publikasi.`,
      });
    }
    if (
      item.imageSrc.includes("/images/countries/") ||
      item.imageSrc.includes("/images/hero/")
    ) {
      issues.push({
        level: "error",
        code: "STOCK_IMAGE_IN_GALLERY",
        message: `Item galeri "${item.id}" tidak boleh menggunakan foto negara/hero stok.`,
      });
    }
  }

  // 4. Phone / WhatsApp format if configured
  if (params.siteConfig.contact.whatsappNumber) {
    const normalized = normalizeWhatsAppNumber(
      params.siteConfig.contact.whatsappNumber
    );
    if (!normalized) {
      issues.push({
        level: "error",
        code: "INVALID_WHATSAPP_FORMAT",
        message:
          "Format siteConfig.contact.whatsappNumber tidak valid (harus 10–15 digit internasional).",
      });
    }
  }

  if (params.siteConfig.verificationStatus === "pending") {
    issues.push({
      level: "warning",
      code: "COMPANY_VERIFICATION_PENDING",
      message:
        "Identitas badan hukum, SIP3MI, dan kontak resmi perusahaan masih berstatus pending verification.",
    });
  }

  return issues;
}
