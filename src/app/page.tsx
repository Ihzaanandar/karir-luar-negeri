import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Lock,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { destinationCountries } from "@/data/countries";
import { generalRequirements, placementSteps } from "@/data/procedures";
import { buildMetadata, getVerifiedOrganizationJsonLd } from "@/lib/seo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { InteractiveCountryShowcase } from "@/components/home/InteractiveCountryShowcase";
import { PlacementStepperClient } from "@/components/procedures/PlacementStepperClient";

export const metadata = buildMetadata({
  title: "LokerMancaNegara — Info Belajar dan Kerja di Luar Negeri",
  description:
    "LokerMancaNegara menyediakan informasi belajar dan bekerja di luar negeri melalui proses yang transparan, profesional, dan bertanggung jawab.",
  path: "/",
});

const BENEFIT_GRID = [
  {
    title: "Informasi Jelas & Resmi",
    desc: "Setiap tahapan penempatan dan persyaratan dijelaskan terbuka sebelum Anda mengambil keputusan.",
    Icon: ShieldCheck,
  },
  {
    title: "Pendampingan Langsung",
    desc: "Calon peserta dan keluarga dapat berkonsultasi langsung dengan petugas perusahaan tanpa perantara.",
    Icon: Users,
  },
  {
    title: "Privasi Dokumen Aman",
    desc: "Tidak ada pendaftaran akun maupun unggah e-KTP atau paspor di website publik.",
    Icon: Lock,
  },
  {
    title: "Syarat Terukur (19–48 Tahun)",
    desc: "Kriteria usia, identitas Dukcapil sinkron, dan paspor berlaku disampaikan secara lugas.",
    Icon: FileCheck2,
  },
  {
    title: "Cakupan Negara & Bidang Luas",
    desc: "Eropa (General/Skilled Worker, Plantation), US (Resto/Hospitality), Jepang (Hotel, Pertanian, Peternakan), dan Korea Selatan (Pabrik di Busan).",
    Icon: Compass,
  },
  {
    title: "Verifikasi Terbuka",
    desc: "Pengunjung dapat memeriksa legalitas perusahaan secara mandiri melalui portal resmi pemerintah.",
    Icon: Building2,
  },
];

export default function HomePage() {
  const orgJsonLd = getVerifiedOrganizationJsonLd();

  return (
    <>
      {orgJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      )}

      {/* 1. DIAGONAL SPLIT HERO (Inspired by jobimpian.com) */}
      <section className="relative overflow-hidden border-b border-[#DDD7CA] bg-[#F7F4ED]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          {/* Left Copy Column (~55%) */}
          <div className="relative z-10 px-4 py-12 sm:px-6 md:py-16 lg:col-span-7 lg:py-24 lg:pl-8 lg:pr-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#954E33]">
              Info Belajar dan Kerja di Luar Negeri
            </p>

            <h1 className="heading-hero mt-4 text-[#292A26]">
              Raih Peluang Kerja Internasional,{" "}
              <span className="italic text-[#263B2D]">
                Wujudkan Masa Depan yang Lebih Baik.
              </span>
            </h1>

            {/* Short Horizontal Accent Rule */}
            <div
              className="mt-5 h-[3px] w-16 bg-[#263B2D]"
              aria-hidden="true"
            />

            <p className="editorial-prose mt-5 text-base leading-relaxed text-[#5E5D57] sm:text-lg">
              Kami membantu Anda memperoleh informasi peluang belajar dan bekerja
              di luar negeri—meliputi kawasan Eropa (UK, Belanda, Jerman, Ceko,
              Slovakia, Polandia, Bulgaria, dll.), Amerika Serikat (US), Jepang,
              serta Korea Selatan (Busan)—melalui proses yang transparan dan
              bertanggung jawab.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/tentang-kami"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#263B2D] px-7 py-3 text-sm font-semibold text-[#F7F4ED] shadow-sm transition-colors hover:bg-[#1F3327]"
              >
                <span>Tentang Kami</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <WhatsAppButton
                context={{ type: "general", pageLabel: "Beranda" }}
                label="Hubungi Kami"
                unconfiguredLabel="Konsultasi Sekarang"
                variant="outline"
                className="min-h-[48px] rounded-md bg-white px-7 py-3"
              />
            </div>
          </div>

          {/* Right Diagonal Angled Photo Column (~45%) */}
          <div className="relative h-[320px] sm:h-[400px] lg:col-span-5 lg:h-[580px]">
            <div className="relative h-full w-full overflow-hidden lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
              <Image
                src="/images/hero/hero-consultation.jpg"
                alt="Konsultasi persiapan belajar dan bekerja di luar negeri bersama pendamping resmi"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1F3327]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1F3327]/25 lg:to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFT TINTED 3x2 BENEFITS GRID (Inspired by jobimpian.com "Why Dream Agency") */}
      <section className="border-b border-[#DDD7CA] bg-white py-14 lg:py-20">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
              Mengapa Memilih Jalur Kami
            </p>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Pendekatan Terbuka untuk Calon Peserta &amp; Keluarga
            </h2>
            <div
              className="mt-4 h-[3px] w-14 bg-[#B66B4E]"
              aria-hidden="true"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-[#DDD7CA] bg-[#E8E1D5]/50 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFIT_GRID.map((item) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#DDD7CA] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#263B2D]/40 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#263B2D] text-[#F7F4ED]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-[#292A26]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. DARK SPLIT REQUIREMENTS + CONSULTATION PANEL */}
      <section className="dark-surface relative overflow-hidden bg-[#1F3327] py-16 text-[#F7F4ED] lg:py-24">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Clear Bulleted Requirements */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              Persyaratan Peserta
            </p>
            <h2 className="heading-section mt-2 text-white">
              Syarat Umum &amp; Dokumen yang Dibutuhkan
            </h2>
            <div
              className="mt-4 h-[3px] w-14 bg-[#B66B4E]"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
              Pastikan dokumen kependudukan dan perjalanan Anda sesuai sebelum
              menghubungi tim kami untuk penjelasan kontrak dan estimasi waktu
              proses.
            </p>

            <div className="mt-7 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#E5A992]">
                  Syarat Peserta
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#E8E1D5]">
                  {generalRequirements[0].items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A992]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#F7F4ED]/15 pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#E5A992]">
                  Dokumen Administrasi Utama
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#E8E1D5]">
                  {generalRequirements[3].items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A992]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Clean Direct Consultation Card (No Checklist) */}
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-6 text-[#292A26] shadow-xl sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
              Ayo Wujudkan Rencana Anda
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#292A26]">
              Konsultasi Persyaratan &amp; Estimasi Proses
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              Sudah memiliki dokumen di atas atau ingin menanyakan kelengkapan
              yang diperlukan? Hubungi kontak resmi perusahaan untuk
              mendapatkan penjelasan kontrak kerja, ketersediaan posisi, dan
              estimasi waktu proses secara langsung.
            </p>

            <div className="mt-6 space-y-3 border-t border-[#DDD7CA] pt-6">
              <WhatsAppButton
                context={{ type: "general", pageLabel: "Persyaratan Beranda" }}
                label="Hubungi via WhatsApp"
                unconfiguredLabel="Buka Halaman Kontak Resmi"
                fullWidth
                className="min-h-[48px] rounded-md"
              />
              <Link
                href="/prosedur-penempatan"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
              >
                Lihat Alur &amp; Persyaratan Lengkap
              </Link>
            </div>

            <p className="mt-4 text-xs text-[#5E5D57]">
              Privasi terjaga · Tanpa formulir pendaftaran atau unggah dokumen
              online.
            </p>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DESTINATION COUNTRIES SHOWCASE */}
      <section className="border-b border-[#DDD7CA] bg-white py-16 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#954E33]">
                Negara Tujuan
              </p>
              <h2 className="heading-section mt-2 text-[#292A26]">
                Jelajahi Negara Tujuan Secara Interaktif
              </h2>
              <div
                className="mt-4 h-[3px] w-14 bg-[#263B2D]"
                aria-hidden="true"
              />
            </div>

            <Link
              href="/negara-tujuan"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:border-[#263B2D]"
            >
              <span>Buka Semua Negara</span>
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
              Alur Penempatan
            </p>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Tahapan Proses yang Jelas &amp; Terarah
            </h2>
            <div
              className="mt-4 h-[3px] w-14 bg-[#B66B4E]"
              aria-hidden="true"
            />
          </div>

          <PlacementStepperClient
            steps={placementSteps.slice(0, 6)}
            compactMode
          />
        </Reveal>
      </section>

      {/* 7. DIAGONAL CLOSING ASSISTANCE BANNER (Inspired by jobimpian.com Closing Banner) */}
      <section className="dark-surface relative overflow-hidden bg-[#263B2D] text-[#F7F4ED]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 lg:col-span-7 lg:py-20 lg:pl-8 lg:pr-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              Pendampingan Resmi
            </p>
            <h2 className="heading-section mt-2 text-white">
              Kami Siap Dampingi Rencana Belajar &amp; Kerja Anda di Luar Negeri
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
              Mulai dari pengecekan dokumen hingga penjelasan kontrak kerja dan
              estimasi waktu proses, tim kami siap memberikan informasi yang
              jujur bagi Anda dan keluarga.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <WhatsAppButton
                context={{ type: "general", pageLabel: "Banner Bantuan" }}
                label="Hubungi Kami via WhatsApp"
                unconfiguredLabel="Hubungi Kontak Resmi"
                variant="outline"
                className="min-h-[46px] rounded-md border-[#F7F4ED] bg-transparent text-white hover:bg-[#F7F4ED] hover:text-[#263B2D]"
              />
              <Link
                href="/tentang-kami#legalitas"
                className="inline-flex min-h-[46px] items-center rounded-md border border-[#F7F4ED]/30 px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
              >
                Periksa Legalitas
              </Link>
            </div>
          </div>

          <div className="relative h-[280px] sm:h-[340px] lg:col-span-5 lg:h-[420px]">
            <div className="relative h-full w-full overflow-hidden lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
              <Image
                src="/images/company/office-consultation.jpg"
                alt="Ruang konsultasi layanan informasi belajar dan kerja di luar negeri"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREE CONSULTATION STRIP (Inspired by jobimpian.com Consultation Strip) */}
      <section className="bg-[#E8E1D5]/65 py-12 lg:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#954E33]">
              Konsultasi Terbuka
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#292A26] sm:text-3xl">
              Konsultasi Langsung Dengan Kami
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/kontak"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#263B2D] px-6 py-3 text-sm font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Buka Halaman Kontak</span>
            </Link>
            <Link
              href="/faq"
              className="inline-flex min-h-[48px] items-center rounded-md border border-[#263B2D] bg-white px-6 py-3 text-sm font-semibold text-[#263B2D] transition-colors hover:bg-[#F7F4ED]"
            >
              Baca FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
