import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { companyProfile } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { formatDateID } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Tentang Kami & Legalitas Perusahaan",
  description:
    "Profil perusahaan, visi misi, nilai, bidang layanan, serta keterbukaan informasi legalitas SIP3MI, SIP2MI, dan tautan verifikasi resmi pemerintah.",
  path: "/tentang-kami",
});

export default function AboutPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Tentang Kami" }]}
        eyebrow="Profil Perusahaan"
        title="Komitmen Penempatan yang Jelas, Terukur, dan Berpihak pada Pelindungan Pekerja"
        description={companyProfile.introSummary}
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <ShieldCheck className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Verifikasi Independen</span>
            </div>
            <p className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
              SIP3MI &amp; SIP2MI Terbuka
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Status badan hukum dan izin perekrutan selalu dapat diperiksa
              langsung pada portal resmi pemerintah.
            </p>
            <div className="mt-4 border-t border-[#DDD7CA] pt-3">
              <a
                href="#legalitas"
                className="text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
              >
                Lihat Dossier Legalitas &darr;
              </a>
            </div>
          </div>
        }
      />

      {/* 2. Profil & Sejarah */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="heading-section text-[#292A26]">
              Profil &amp; Sejarah Perusahaan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
              <strong className="text-[#292A26]">Bidang Layanan:</strong>{" "}
              {companyProfile.businessField}
            </p>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {companyProfile.history.map((paragraph, idx) => (
              <p
                key={idx}
                className="editorial-prose text-base leading-relaxed text-[#292A26]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Visi & Misi */}
      <section className="border-b border-[#DDD7CA] bg-[#E8E1D5]/55 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4E5842]">
              Visi
            </p>
            <blockquote className="mt-3 font-serif text-xl font-medium leading-relaxed text-[#292A26]">
              &ldquo;{companyProfile.vision}&rdquo;
            </blockquote>
          </div>

          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4E5842]">
              Misi Perusahaan
            </p>
            <ul className="mt-4 space-y-3">
              {companyProfile.mission.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#263B2D]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-[#292A26] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Nilai Perusahaan */}
      <section className="border-b border-[#DDD7CA] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-section text-[#292A26]">Nilai Perusahaan</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyProfile.values.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-lg border border-[#DDD7CA] bg-[#F7F4ED] p-5"
              >
                <span className="font-serif text-sm font-semibold text-[#954E33]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bidang Layanan & Keunggulan */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="heading-section text-[#292A26]">Bidang Layanan</h2>
              <div className="mt-6 space-y-4">
                {companyProfile.services.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-lg border border-[#DDD7CA] bg-white p-5"
                  >
                    <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                      {service.description}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#4E5842]">
                      {service.scopeNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="heading-section text-[#292A26]">
                Keunggulan yang Dapat Diperiksa
              </h2>
              <div className="mt-6 space-y-4">
                {companyProfile.strengths.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[#DDD7CA] bg-[#E8E1D5]/45 p-5"
                  >
                    <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#4E5842]">
                      Dasar fakta: {item.basis}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Legalitas & Verifikasi Perusahaan */}
      <section
        id="legalitas"
        className="border-b border-[#DDD7CA] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4E5842]">
              Transparansi Perizinan
            </p>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Legalitas &amp; Verifikasi Resmi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              Status perusahaan sebagai P3MI hanya dinyatakan aktif apabila
              seluruh izin badan usaha dan perizinan penempatan telah tercatat
              sah serta terverifikasi pada portal pemerintah.
            </p>
          </div>

          {siteConfig.legalitas.licenseStatus === "pending_verification" && (
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#B66B4E]/40 bg-[#F7F4ED] p-4 sm:p-5">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-[#292A26]">
                <p className="font-semibold">
                  Status Verifikasi Dokumen Perusahaan: Menunggu Konfirmasi
                </p>
                <p className="mt-1 text-[#5E5D57]">
                  Website ini belum mencantumkan klaim izin aktif karena nomor
                  SIP3MI, akta badan hukum, dan alamat kantor resmi masih
                  menunggu pengisian dan verifikasi oleh manajemen perusahaan.
                </p>
              </div>
            </div>
          )}

          {/* Data Legalitas Terverifikasi */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-[#DDD7CA] bg-[#F7F4ED] p-6 lg:col-span-7">
              <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                Identitas &amp; Dokumen Perusahaan
              </h3>
              <dl className="mt-4 divide-y divide-[#DDD7CA] text-sm">
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Nama Badan Hukum</dt>
                  <dd className="mt-1 font-medium text-[#292A26] sm:col-span-2 sm:mt-0">
                    {siteConfig.legalEntityName ?? "Belum dikonfirmasi"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Nomor SIP3MI</dt>
                  <dd className="mt-1 font-medium text-[#292A26] sm:col-span-2 sm:mt-0">
                    {siteConfig.legalitas.sip3miNumber ??
                      "Menunggu verifikasi nomor izin"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">NIB Perusahaan</dt>
                  <dd className="mt-1 font-medium text-[#292A26] sm:col-span-2 sm:mt-0">
                    {siteConfig.legalitas.nib ?? "Belum dikonfirmasi"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Status Perizinan</dt>
                  <dd className="mt-1 font-medium text-[#292A26] sm:col-span-2 sm:mt-0">
                    {siteConfig.legalitas.licenseStatus === "active"
                      ? `Aktif (terakhir diperiksa ${formatDateID(
                          siteConfig.legalitas.lastCheckedAt
                        )})`
                      : "Belum diperiksa / menunggu verifikasi"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Alamat Resmi</dt>
                  <dd className="mt-1 flex items-start gap-2 text-[#292A26] sm:col-span-2 sm:mt-0">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5E5D57]"
                      aria-hidden="true"
                    />
                    <span>
                      {siteConfig.contact.address ?? "Menunggu konfirmasi alamat resmi"}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#DDD7CA] bg-[#E8E1D5]/45 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-[#263B2D]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                    Memahami Perbedaan SIP3MI &amp; SIP2MI
                  </h3>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E5D57]">
                  <p>
                    <strong className="text-[#292A26]">SIP3MI:</strong>{" "}
                    {companyProfile.legalitasExplanation.sip3miDefinition}
                  </p>
                  <p>
                    <strong className="text-[#292A26]">SIP2MI:</strong>{" "}
                    {companyProfile.legalitasExplanation.sip2miDefinition}
                  </p>
                  <p>{companyProfile.legalitasExplanation.verificationGuidance}</p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
                >
                  <span>Periksa Legalitas Perusahaan</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-2 text-center text-xs text-[#5E5D57]">
                  Membuka direktori resmi P3MI di siskop2mi.bp2mi.go.id
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA WhatsApp */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-[#DDD7CA] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h2 className="heading-card text-[#292A26]">
                Ingin Berkonsultasi atau Memastikan Informasi Perusahaan?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">
                Hubungi kontak resmi perusahaan atau lihat daftar lowongan yang
                tersedia saat ini.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton
                context={{ type: "general", pageLabel: "Tentang Kami" }}
                label="Hubungi via WhatsApp"
                unconfiguredLabel="Halaman Kontak Resmi"
              />
              <Link
                href="/lowongan"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] hover:bg-[#E8E1D5]"
              >
                Lihat Lowongan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
