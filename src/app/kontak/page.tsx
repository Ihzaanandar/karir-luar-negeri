import {
  AlertCircle,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata = buildMetadata({
  title: "Kontak Kami",
  description:
    "Informasi kontak resmi perusahaan, WhatsApp konsultasi, alamat kantor, jam operasional, dan tautan lokasi Google Maps.",
  path: "/kontak",
});

export default function ContactPage() {
  const whatsappHref = getWhatsAppHref({ type: "contact" });

  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Kontak Kami" }]}
        eyebrow="Hubungi Perusahaan"
        title="Kontak Kami"
        description="Website ini tidak menyediakan formulir pendaftaran online maupun unggah berkas pribadi. Untuk konsultasi lowongan dan prosedur penempatan, silakan gunakan kanal resmi perusahaan di bawah ini."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-[#263B2D] p-5 text-[#F7F4ED] shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              Konsultasi Resmi
            </p>
            <p className="mt-2 font-serif text-lg font-semibold text-white">
              Komunikasi Langsung Tanpa Perantara
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#E8E1D5]">
              Jangan pernah mengirim dokumen pribadi atau transfer ke rekening
              pribadi di luar kontak resmi perusahaan.
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

        {siteConfig.verificationStatus === "pending" && (
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#B66B4E]/40 bg-white p-4 sm:p-5 text-sm">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#292A26]">
                Informasi Kontak Resmi Menunggu Pengisian Manajemen Perusahaan
              </p>
              <p className="mt-1 text-[#5E5D57]">
                Nomor WhatsApp, telepon kantor, alamat email, dan titik lokasi
                Google Maps tidak diisi dengan data fiktif dan akan diaktifkan
                segera setelah dikonfirmasi oleh pengelola resmi perusahaan.
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details List */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#263B2D] text-[#F7F4ED]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-lg font-semibold text-[#292A26]">
                    WhatsApp Konsultasi Resmi
                  </h2>
                  <p className="mt-1 text-sm text-[#5E5D57]">
                    {whatsappHref && siteConfig.contact.whatsappDisplay
                      ? `Nomor resmi: ${siteConfig.contact.whatsappDisplay}`
                      : "Nomor WhatsApp resmi perusahaan belum dikonfigurasi."}
                  </p>
                  <div className="mt-4">
                    {whatsappHref ? (
                      <WhatsAppButton
                        context={{ type: "contact" }}
                        label="Mulai Konsultasi via WhatsApp"
                      />
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-4 py-2 text-sm text-[#5E5D57]">
                        Tautan WhatsApp aktif setelah nomor resmi dikonfirmasi
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#263B2D]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-serif text-base font-semibold text-[#292A26]">
                    Telepon Kantor
                  </h2>
                </div>
                <p className="mt-3 text-sm text-[#5E5D57]">
                  {siteConfig.contact.phone ? (
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-[#263B2D] underline underline-offset-4"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  ) : (
                    "Menunggu konfirmasi nomor telepon kantor resmi."
                  )}
                </p>
              </div>

              <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#263B2D]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-serif text-base font-semibold text-[#292A26]">
                    Email Resmi
                  </h2>
                </div>
                <p className="mt-3 text-sm text-[#5E5D57]">
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-[#263B2D] underline underline-offset-4 break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    "Menunggu konfirmasi email domain resmi perusahaan."
                  )}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#263B2D]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#292A26]">
                    Alamat Kantor &amp; Peta Lokasi
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                    {siteConfig.contact.address ??
                      "Alamat kantor pusat menunggu verifikasi dokumen domisili resmi."}
                  </p>
                  {siteConfig.contact.googleMapsUrl ? (
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#263B2D] px-4 py-2 text-sm font-medium text-[#263B2D] hover:bg-[#263B2D] hover:text-[#F7F4ED]"
                    >
                      <span>Buka Lokasi di Google Maps</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-3 text-xs text-[#5E5D57]">
                      Tautan Google Maps akan ditambahkan setelah titik alamat
                      kantor terverifikasi (mengutamakan tautan langsung demi
                      privasi &amp; kecepatan halaman).
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Operational Hours & Safety Notice */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#263B2D]">
                <Clock className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-lg font-semibold text-[#292A26]">
                  Jam Operasional Layanan
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
                {siteConfig.contact.operationalHours ??
                  "Menunggu konfirmasi jam operasional kantor."}
              </p>

              <div className="mt-6 border-t border-[#DDD7CA] pt-5">
                <h3 className="font-serif text-base font-semibold text-[#292A26]">
                  Media Sosial Resmi
                </h3>
                {siteConfig.socials.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm">
                    {siteConfig.socials.map((soc) => (
                      <li key={soc.platform}>
                        <a
                          href={soc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#263B2D] underline underline-offset-4"
                        >
                          <span>{soc.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-[#5E5D57]">
                    Akun media sosial resmi belum dikonfigurasi.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-[#DDD7CA] bg-[#E8E1D5]/55 p-6">
              <div className="flex items-center gap-2 text-[#263B2D]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-base font-semibold text-[#292A26]">
                  Verifikasi Sebelum Berkomunikasi
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">
                Jangan pernah mengirimkan foto KTP, paspor, atau mentransfer
                biaya kepada pihak yang mengaku petugas melalui nomor yang tidak
                tercantum di halaman resmi perusahaan atau portal{" "}
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#263B2D] underline underline-offset-4"
                >
                  SISKOP2MI
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
