import type { SiteConfig } from "@/types/company";

/**
 * Konfigurasi terpusat website P3MI.
 * Catatan pengelola: Seluruh data berstatus `null` atau `pending_verification`
 * wajib diisi dengan data resmi perusahaan yang telah diverifikasi sebelum
 * rilis komersial penuh. Jangan mengisi nomor izin, kontak, atau nama badan
 * hukum fiktif.
 */
export const siteConfig: SiteConfig = {
  brandName: "Layanan Informasi Penempatan Kerja Luar Negeri",
  shortName: "Portal Informasi P3MI",
  legalEntityName: null,
  tagline:
    "Informasi resmi penempatan Pekerja Migran Indonesia secara prosedural, transparan, dan bertanggung jawab.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.org",
  verificationStatus: "pending",
  logoPath: "/images/icons/logo-mark.svg",
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || null,
    phone: null,
    email: null,
    address: null,
    city: null,
    googleMapsUrl: null,
    operationalHours: "Senin – Jumat, 08.30 – 16.30 WIB (menunggu konfirmasi kantor resmi)",
  },
  legalitas: {
    sip3miNumber: null,
    nib: null,
    licenseStatus: "pending_verification",
    lastCheckedAt: null,
    officialVerificationUrl:
      "https://siskop2mi.bp2mi.go.id/profil/lembaga/list_lembaga/p3mi",
    officialVerificationLabel: "Periksa Legalitas P3MI di SISKOP2MI",
  },
  socials: [],
  analyticsEnabled: false,
};
