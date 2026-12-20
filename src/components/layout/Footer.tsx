import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getWhatsAppHref } from "@/lib/whatsapp";

export function Footer() {
  const whatsappHref = getWhatsAppHref({
    type: "general",
    pageLabel: "Footer",
  });

  const currentYear = 2026;

  return (
    <footer className="dark-surface border-t border-[#263B2D] bg-[#1F3327] text-[#F7F4ED]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Peringatan Penipuan Banner */}
        <div className="mb-10 rounded-lg border border-[#B66B4E]/45 bg-[#263B2D] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-[#E5A992] sm:mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed text-[#E8E1D5]">
              <p className="font-serif font-semibold text-[#F7F4ED]">
                Peringatan Kewaspadaan Penipuan Lowongan Kerja Luar Negeri
              </p>
              <p className="mt-1">
                Perusahaan tidak pernah melayani pendaftaran melalui calo perorangan,
                transfer biaya ke rekening pribadi, ataupun keberangkatan menggunakan
                visa kunjungan/turis. Selalu verifikasi legalitas P3MI secara resmi di{" "}
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F7F4ED] underline underline-offset-4 hover:text-[#E8E1D5]"
                >
                  portal resmi SISKOP2MI
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Profil Singkat */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logoPath}
                alt={siteConfig.shortName}
                width={36}
                height={36}
                className="h-9 w-9 rounded-md border border-[#F7F4ED]/20"
              />
              <div>
                <p className="font-serif text-base font-semibold text-[#F7F4ED]">
                  {siteConfig.legalEntityName ?? siteConfig.shortName}
                </p>
                <p className="text-xs text-[#E8E1D5]/80">
                  Penempatan Tenaga Kerja Indonesia
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#E8E1D5]/90">
              {siteConfig.tagline}
            </p>
            <div className="mt-4 inline-flex items-start gap-2 rounded-md border border-[#F7F4ED]/15 bg-[#263B2D]/70 px-3 py-2 text-xs text-[#E8E1D5]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C5CEBA]" aria-hidden="true" />
              <span>
                Status Legalitas:{" "}
                {siteConfig.legalitas.sip3miNumber
                  ? `SIP3MI ${siteConfig.legalitas.sip3miNumber}`
                  : "Menunggu verifikasi data izin resmi perusahaan"}
              </span>
            </div>
          </div>

          {/* Navigasi */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#F7F4ED]">
              Perusahaan
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#E8E1D5]">
              <li>
                <Link href="/" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/lowongan" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Lowongan Kerja
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Galeri Dokumentasi
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi PMI */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#F7F4ED]">
              Informasi &amp; Perlindungan
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#E8E1D5]">
              <li>
                <Link href="/negara-tujuan" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Negara Tujuan
                </Link>
              </li>
              <li>
                <Link href="/prosedur-penempatan" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Prosedur &amp; Persyaratan
                </Link>
              </li>
              <li>
                <Link href="/perlindungan-pmi" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Perlindungan PMI
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Pertanyaan Umum (FAQ)
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-white hover:underline underline-offset-4"
                >
                  <span>Cek P3MI di SISKOP2MI</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak Resmi */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#F7F4ED]">
              Kontak Resmi
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#E8E1D5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5CEBA]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.address ??
                    "Alamat kantor resmi menunggu konfirmasi dokumen perusahaan."}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5CEBA]" aria-hidden="true" />
                <span>
                  {whatsappHref && siteConfig.contact.whatsappDisplay ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-white"
                    >
                      WhatsApp: {siteConfig.contact.whatsappDisplay}
                    </a>
                  ) : (
                    siteConfig.contact.phone ??
                    "Nomor telepon/WhatsApp resmi menunggu konfirmasi perusahaan."
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5CEBA]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="underline underline-offset-4 hover:text-white"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    "Email resmi perusahaan menunggu konfirmasi."
                  )}
                </span>
              </li>
            </ul>
            {siteConfig.socials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {siteConfig.socials.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#F7F4ED]/25 px-2.5 py-1 text-xs text-[#F7F4ED] hover:bg-[#263B2D]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-[#F7F4ED]/15 pt-6 text-xs text-[#E8E1D5]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear}{" "}
            {siteConfig.legalEntityName ?? siteConfig.shortName}. Seluruh hak
            dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/kebijakan-privasi"
              className="py-1 text-[#E8E1D5] hover:text-white hover:underline underline-offset-4"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/perlindungan-pmi"
              className="py-1 text-[#E8E1D5] hover:text-white hover:underline underline-offset-4"
            >
              Pusat Pengaduan Resmi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
