import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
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
                  Informasi Belajar &amp; Kerja Luar Negeri
                </p>
              </div>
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
                <Link href="/faq" className="inline-block py-1 hover:text-white hover:underline underline-offset-4">
                  Pertanyaan Umum (FAQ)
                </Link>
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
          </div>
        </div>
      </div>
    </footer>
  );
}
