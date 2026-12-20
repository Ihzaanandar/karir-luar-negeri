import { siteConfig } from "@/data/site-config";

export interface WhatsAppContext {
  type: "general" | "job" | "country" | "contact" | "procedure";
  jobTitle?: string;
  countryName?: string;
  pageLabel?: string;
}

/**
 * Normalizes a phone number to international digits-only format (no +, spaces, or hyphens).
 * Returns null if the number is missing or invalid.
 */
export function normalizeWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppMessage(context: WhatsAppContext): string {
  switch (context.type) {
    case "job": {
      const job = context.jobTitle ?? "[Nama Pekerjaan]";
      const country = context.countryName ?? "[Negara Tujuan]";
      return [
        "Halo, saya mendapatkan informasi lowongan dari website perusahaan.",
        `Saya tertarik dengan posisi ${job} di ${country}.`,
        "Saya ingin mengetahui lebih lanjut mengenai persyaratan dan proses penempatannya.",
        "Terima kasih.",
      ].join("\n\n");
    }
    case "country": {
      const country = context.countryName ?? "[Negara Tujuan]";
      return [
        "Halo, saya membaca informasi negara tujuan penempatan di website perusahaan.",
        `Saya ingin berkonsultasi mengenai peluang kerja dan persyaratan penempatan ke ${country}.`,
        "Terima kasih.",
      ].join("\n\n");
    }
    case "procedure":
      return [
        "Halo, saya membaca informasi prosedur dan persyaratan penempatan di website perusahaan.",
        "Saya ingin berkonsultasi mengenai dokumen dan tahapan pendaftaran yang berlaku.",
        "Terima kasih.",
      ].join("\n\n");
    case "contact":
      return [
        "Halo, saya mengunjungi halaman Kontak di website perusahaan.",
        "Saya ingin menanyakan informasi penempatan kerja ke luar negeri.",
        "Terima kasih.",
      ].join("\n\n");
    case "general":
    default: {
      const label = context.pageLabel ? ` (dari halaman ${context.pageLabel})` : "";
      return [
        `Halo, saya mengunjungi website resmi perusahaan${label}.`,
        "Saya ingin berkonsultasi mengenai informasi lowongan dan prosedur penempatan PMI.",
        "Terima kasih.",
      ].join("\n\n");
    }
  }
}

/**
 * Returns a safe, URL-encoded WhatsApp click-to-chat URL, or null if no
 * verified/configured WhatsApp number exists in siteConfig.
 */
export function getWhatsAppHref(context: WhatsAppContext): string | null {
  const normalized = normalizeWhatsAppNumber(siteConfig.contact.whatsappNumber);
  if (!normalized) return null;
  const message = buildWhatsAppMessage(context);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppConfigured(): boolean {
  return normalizeWhatsAppNumber(siteConfig.contact.whatsappNumber) !== null;
}
