import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  ExternalLink,
  Lock,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { companyProfile } from "@/data/company";
import { getPublicJobs } from "@/data/jobs";
import { destinationCountries } from "@/data/countries";
import { placementSteps } from "@/data/procedures";
import { galleryItems } from "@/data/gallery";
import { buildMetadata, getVerifiedOrganizationJsonLd } from "@/lib/seo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { InteractiveHeroShowcase } from "@/components/home/InteractiveHeroShowcase";
import { InteractiveFeaturedJobs } from "@/components/home/InteractiveFeaturedJobs";
import { InteractiveCountryShowcase } from "@/components/home/InteractiveCountryShowcase";
import { PlacementStepperClient } from "@/components/procedures/PlacementStepperClient";
import { ReadinessChecklistClient } from "@/components/home/ReadinessChecklistClient";

export const metadata = buildMetadata({
  title: "Informasi Resmi Penempatan Tenaga Kerja Indonesia ke Luar Negeri",
  description:
    "Portal informasi perusahaan penempatan tenaga kerja Indonesia ke luar negeri yang transparan, prosedural, dan mengutamakan pelindungan Pekerja Migran Indonesia.",
  path: "/",
});

const TRUST_PILLARS = [
  {
    code: "01",
    title: "Tanpa Akun & Unggah Berkas",
    desc: "Privasi KTP dan paspor Anda tidak dikumpulkan lewat formulir web.",
    Icon: Lock,
  },
  {
    code: "02",
    title: "Transparansi Biaya Resmi",
    desc: "Mengacu Permen P2MI/BP2MI No. 17 Tahun 2025 secara tertulis.",
    Icon: Scale,
  },
  {
    code: "03",
    title: "Verifikasi Mandiri SISKOP2MI",
    desc: "Terhubung langsung ke direktori P3MI pemerintah (.go.id).",
    Icon: ShieldCheck,
  },
  {
    code: "04",
    title: "Terbuka untuk Keluarga",
    desc: "Syarat, kontrak, dan hak PMI dijelaskan sebelum keputusan dibuat.",
    Icon: Compass,
  },
];

export default function HomePage() {
  const publicJobs = getPublicJobs();
  const featuredJobs = publicJobs.slice(0, 4);
  const verifiedGallery = galleryItems.filter(
    (g) => g.isAuthenticCompanyDoc && g.consentObtained
  );
  const orgJsonLd = getVerifiedOrganizationJsonLd();

  return (
    <>
      {orgJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      )}

      {/* 1. HERO — Interactive Editorial Split */}
      <section className="relative overflow-hidden border-b border-[#DDD7CA] bg-[#F7F4ED]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] border-l border-[#DDD7CA]/70 bg-[#E8E1D5]/55 lg:block"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Expressive Typography */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#954E33]">
              <span
                className="h-[1.5px] w-7 bg-[#B66B4E]"
                aria-hidden="true"
              />
              <span>Penempatan Prosedural &amp; Pelindungan PMI</span>
            </div>

            <h1 className="heading-hero mt-5 text-[#292A26]">
              Raih Peluang Kerja Internasional,{" "}
              <span className="italic text-[#263B2D]">
                Wujudkan Masa Depan yang Lebih Baik.
              </span>
            </h1>

            <p className="editorial-prose mt-5 text-base leading-relaxed text-[#5E5D57] sm:text-lg">
              Kami membantu Anda memperoleh informasi dan kesempatan kerja ke
              luar negeri melalui proses penempatan yang transparan,
              profesional, dan bertanggung jawab.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/lowongan"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#263B2D] px-7 py-3 text-sm font-medium text-[#F7F4ED] shadow-sm transition-all duration-200 hover:bg-[#1F3327]"
              >
                <span>Lihat Lowongan</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <WhatsAppButton
                context={{ type: "general", pageLabel: "Beranda" }}
                label="Hubungi Kami"
                unconfiguredLabel="Hubungi Kami"
                variant="outline"
                className="min-h-[48px] rounded-full bg-white/85 px-7 py-3"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DDD7CA] pt-5 text-xs text-[#5E5D57]">
              <span>
                Periksa legalitas P3MI secara terbuka di{" "}
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
                >
                  SISKOP2MI (kp2mi.go.id)
                </a>
              </span>
            </div>
          </div>

          {/* Right Interactive 3-Tab Showcase */}
          <div className="lg:col-span-6">
            <InteractiveHeroShowcase />
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ASSURANCE STRIP */}
      <section className="border-b border-[#DDD7CA] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.code}
                  className="flex items-start gap-3.5 lg:border-l lg:border-[#DDD7CA] lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F4ED] text-[#263B2D] ring-1 ring-[#DDD7CA]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-semibold text-[#292A26]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE FEATURED JOBS */}
      <section className="border-b border-[#DDD7CA] bg-[#F7F4ED] py-16 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
                Peluang Kerja Luar Negeri
              </p>
              <h2 className="heading-section mt-2 text-[#292A26]">
                Lowongan Kerja Pilihan
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
                Pilih bidang pekerjaan di bawah ini atau klik salah satu posisi
                untuk melihat sorotan kualifikasi secara langsung.
              </p>
            </div>

            <Link
              href="/lowongan"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#263B2D] bg-white px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#263B2D] hover:text-[#F7F4ED]"
            >
              <span>Jelajahi Semua Lowongan</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <InteractiveFeaturedJobs jobs={featuredJobs} />

          {siteConfig.verificationStatus === "pending" && (
            <p className="mt-6 text-xs text-[#5E5D57]">
              * Catatan transparansi: Data posisi bertanda format pratinjau
              sedang menunggu verifikasi nomor SIP2MI dan surat permintaan resmi
              perusahaan.
            </p>
          )}
        </Reveal>
      </section>

      {/* 4. COMPANY INTRODUCTION — Editorial Magazine Spread */}
      <section className="border-b border-[#DDD7CA] bg-[#E8E1D5]/45 py-16 lg:py-24">
        <Reveal className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#DDD7CA] bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E8E1D5]">
                <Image
                  src="/images/company/office-consultation.jpg"
                  alt="Ruang diskusi profesional dengan pencahayaan alami untuk konsultasi penempatan kerja"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3 text-xs text-[#5E5D57]">
                <span>Pendampingan Terbuka</span>
                <span className="font-semibold text-[#263B2D]">
                  Tanpa Perantara Tidak Sah
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
              Profil Perusahaan
            </p>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Kepercayaan Dibangun dari Kejelasan Sejak Hari Pertama
            </h2>
            <p className="editorial-prose mt-4 text-base leading-relaxed text-[#5E5D57]">
              {companyProfile.introSummary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#263B2D]/15 pt-7 sm:grid-cols-2">
              {companyProfile.values.map((val, idx) => (
                <div key={val.title}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-xs font-semibold text-[#954E33]">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-serif text-base font-semibold text-[#292A26]">
                      {val.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/tentang-kami"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#263B2D] px-6 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
              >
                <span>Tentang Kami &amp; Legalitas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/perlindungan-pmi"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#263B2D] hover:underline underline-offset-4"
              >
                Pelajari Hak &amp; Perlindungan PMI
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. INTERACTIVE DESTINATION COUNTRIES SHOWCASE */}
      <section className="border-b border-[#DDD7CA] bg-white py-16 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
                Panduan Negara Penempatan
              </p>
              <h2 className="heading-section mt-2 text-[#292A26]">
                Jelajahi Negara Tujuan Secara Interaktif
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
                Klik nama negara di samping untuk melihat ringkasan sektor
                pekerjaan, bahasa, mata uang, serta kontak resmi KBRI/KDEI.
              </p>
            </div>

            <Link
              href="/negara-tujuan"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:border-[#263B2D]"
            >
              <span>Buka Halaman Negara Tujuan</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <InteractiveCountryShowcase countries={destinationCountries} />
        </Reveal>
      </section>

      {/* 6. INTERACTIVE PLACEMENT PROCESS STEPPER */}
      <section className="border-b border-[#DDD7CA] bg-[#F7F4ED] py-16 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
              Alur Penempatan Interaktif
            </p>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Pahami Setiap Tahapan Sebelum Berangkat
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              Pilih nomor tahapan untuk melihat proses resmi dan dokumen yang
              disiapkan.
            </p>
          </div>

          <PlacementStepperClient
            steps={placementSteps.slice(0, 6)}
            compactMode
          />
        </Reveal>
      </section>

      {/* 7. WHY CHOOSE US — Deep Forest Green Contrast Manifesto */}
      <section className="dark-surface bg-[#263B2D] py-16 text-[#F7F4ED] lg:py-24">
        <Reveal className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              Prinsip &amp; Pelindungan
            </p>
            <h2 className="heading-section mt-2 text-[#F7F4ED]">
              Mengapa Keluarga Memilih Jalur Resmi yang Dapat Diperiksa
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
              Kami tidak menjanjikan keberangkatan instan atau klaim promosi
              berlebihan. Seluruh informasi disusun agar Anda dan keluarga dapat
              memverifikasi setiap tahap secara objektif.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/perlindungan-pmi"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F7F4ED] px-6 py-2.5 text-sm font-semibold text-[#263B2D] transition-colors hover:bg-[#E8E1D5]"
              >
                <span>Pusat Perlindungan PMI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/perlindungan-pmi#waspada-penipuan"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F7F4ED]/30 px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
              >
                <ShieldAlert className="h-4 w-4 text-[#E5A992]" aria-hidden="true" />
                <span>Waspada Penipuan</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {companyProfile.strengths.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#F7F4ED]/15 bg-[#1F3327]/80 p-6 transition-colors hover:border-[#F7F4ED]/35"
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#E5A992]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8E1D5]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#F7F4ED]/10 pt-3 text-xs text-[#C5CEBA]">
                  Dasar: {item.basis}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. INTERACTIVE READINESS CHECKLIST + LEGALITAS & GALLERY */}
      <section className="border-b border-[#DDD7CA] bg-white py-16 lg:py-24">
        <Reveal className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Readiness Checklist */}
            <div className="lg:col-span-6">
              <ReadinessChecklistClient />
            </div>

            {/* Legal Verification Dossier */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DDD7CA] bg-[#F7F4ED] p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4E5842]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Dossier Legalitas &amp; Verifikasi</span>
                </div>
                <h2 className="heading-section mt-2 text-[#292A26]">
                  Verifikasi Mandiri di SISKOP2MI
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
                  {companyProfile.legalitasExplanation.verificationGuidance}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#DDD7CA] bg-white p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                      Badan Hukum
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#292A26]">
                      {siteConfig.legalEntityName ??
                        "Menunggu verifikasi akta resmi"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                      Izin Usaha P3MI (SIP3MI)
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#292A26]">
                      {siteConfig.legalitas.sip3miNumber ??
                        "Menunggu verifikasi nomor izin"}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2 text-sm text-[#5E5D57]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#292A26]">SIP3MI:</strong> Izin
                      operasional perusahaan penempatan PMI.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#292A26]">SIP2MI:</strong> Izin
                      perekrutan khusus untuk tiap jabatan dan negara.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#263B2D] px-6 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
                >
                  <span>{siteConfig.legalitas.officialVerificationLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/tentang-kami#legalitas"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#DDD7CA] bg-white px-5 py-2.5 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
                >
                  Detail Legalitas
                </Link>
              </div>
            </div>
          </div>

          {/* Authentic Gallery Strip */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#DDD7CA] bg-[#E8E1D5]/55 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Dokumentasi Autentik</span>
              </div>
              <h2 className="heading-card mt-1.5 text-[#292A26]">
                Galeri Keberangkatan &amp; Pelatihan Perusahaan
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                {verifiedGallery.length > 0
                  ? `Menampilkan ${verifiedGallery.length} dokumentasi asli kegiatan perusahaan yang telah disetujui.`
                  : "Kami tidak menggunakan foto stok atau gambar rekayasa sebagai bukti keberangkatan. Dokumentasi resmi akan dipublikasikan setelah mendapat persetujuan pekerja dan perusahaan tanpa data pribadi sensitif."}
              </p>
            </div>
            <Link
              href="/galeri"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#263B2D] bg-white px-6 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#263B2D] hover:text-[#F7F4ED]"
            >
              <span>Buka Halaman Galeri</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 9. FINAL CTA */}
      <section className="dark-surface bg-[#1F3327] py-14 text-[#F7F4ED] lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              Konsultasi Tanpa Komitmen Awal
            </p>
            <h2 className="heading-section mt-2 text-[#F7F4ED]">
              Diskusikan Rencana Kerja Luar Negeri Anda Bersama Keluarga
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
              Pastikan Anda memahami persyaratan posisi, tahapan dokumen, serta
              perlindungan pekerja secara menyeluruh sebelum memutuskan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <WhatsAppButton
              context={{ type: "general", pageLabel: "CTA Beranda" }}
              label="Hubungi via WhatsApp"
              unconfiguredLabel="Halaman Kontak Resmi"
              variant="secondary"
              className="min-h-[48px] rounded-full bg-[#F7F4ED] px-7 text-[#263B2D] hover:bg-[#E8E1D5]"
            />
            <Link
              href="/faq"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F7F4ED]/30 px-6 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#263B2D]"
            >
              Baca FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
