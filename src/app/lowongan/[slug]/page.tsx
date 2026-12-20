import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { getPublicJobBySlug, getPublicJobs } from "@/data/jobs";
import { siteConfig } from "@/data/site-config";
import { buildMetadata, getVerifiedJobPostingJsonLd } from "@/lib/seo";
import { formatDateID, formatSalary } from "@/lib/utils";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { StatusBadge, VerificationNoteBadge } from "@/components/ui/StatusBadge";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function generateStaticParams() {
  return getPublicJobs().map((job) => ({
    slug: job.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getPublicJobBySlug(slug);
  if (!job) {
    return buildMetadata({
      title: "Lowongan Tidak Ditemukan",
      description: "Detail lowongan tidak tersedia.",
      path: `/lowongan/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${job.title} — ${job.country}`,
    description: job.description,
    path: `/lowongan/${job.slug}`,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getPublicJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const jobJsonLd = getVerifiedJobPostingJsonLd(job);
  const salaryText = formatSalary(
    job.salary,
    job.salaryRangeText,
    job.currency,
    job.salaryPeriod
  );

  const isClosed = job.publicationStatus === "closed";
  const isExpired = job.publicationStatus === "expired";

  return (
    <div className="bg-[#F7F4ED] py-10 sm:py-14">
      {jobJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobJsonLd) }}
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Lowongan Kerja", href: "/lowongan" },
            { label: job.title },
          ]}
        />

        {/* Status Banners for Closed / Expired / Reference Preview */}
        {isClosed && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-lg border border-[#77766F]/40 bg-[#E8E1D5] p-4 text-sm text-[#292A26]"
          >
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Perekrutan Telah Ditutup</p>
              <p className="mt-0.5 text-[#5E5D57]">
                Lowongan ini telah ditutup oleh perusahaan dan tidak menerima
                konsultasi pendaftaran baru. Silakan lihat posisi lain yang
                masih terbuka.
              </p>
            </div>
          </div>
        )}

        {isExpired && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-lg border border-[#B66B4E]/45 bg-[#B66B4E]/12 p-4 text-sm text-[#292A26]"
          >
            <Clock
              className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Masa Berlaku Lowongan Telah Berakhir</p>
              <p className="mt-0.5 text-[#5E5D57]">
                Masa berlaku penawaran posisi ini berakhir pada{" "}
                <strong>{formatDateID(job.validUntil)}</strong>. Pengelola
                sedang meninjau pembaruan atau pembukaan kembali posisi terkait.
              </p>
            </div>
          </div>
        )}

        {job.isReferencePreview && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#DDD7CA] bg-white p-4 text-sm text-[#5E5D57]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#4E5842]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-[#292A26]">
                Pratinjau Struktur Lowongan:{" "}
              </strong>
              Halaman ini menampilkan format lengkap informasi lowongan kerja
              sambil menunggu nomor SIP2MI dan dokumen Job Order resmi dari
              perusahaan. Data belum merupakan penawaran rekrutmen aktif sebelum
              nomor SIP2MI dicantumkan.
            </p>
          </div>
        )}

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Main Content */}
          <div className="space-y-8 lg:col-span-8">
            {/* Header Card */}
            <header className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={job.publicationStatus} />
                {job.isReferencePreview && (
                  <VerificationNoteBadge label="Menunggu Verifikasi SIP2MI" />
                )}
                <span className="rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-3 py-1 text-xs font-medium text-[#5E5D57]">
                  {job.category}
                </span>
              </div>

              <h1 className="heading-hero mt-4 text-[#292A26]">{job.title}</h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5E5D57]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#4E5842]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <Link
                    href={`/negara-tujuan/${job.countrySlug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {job.country}
                  </Link>
                  <span>— {job.location}</span>
                </span>
              </div>

              {/* Key Highlights */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#DDD7CA] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    Gaji &amp; Mata Uang
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#292A26]">
                    {salaryText}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Kuota Kebutuhan
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#292A26]">
                    {job.positions !== null
                      ? `${job.positions} orang`
                      : "Menunggu konfirmasi resmi"}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Masa Berlaku
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#292A26]">
                    s.d. {formatDateID(job.validUntil)}
                  </dd>
                </div>
              </dl>
            </header>

            {/* Deskripsi & Tanggung Jawab */}
            <section className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
              <h2 className="heading-card text-[#292A26]">
                Deskripsi Pekerjaan
              </h2>
              <p className="editorial-prose mt-3 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
                {job.description}
              </p>

              <h3 className="mt-7 font-serif text-lg font-semibold text-[#292A26]">
                Tanggung Jawab Utama
              </h3>
              <ul className="mt-3 space-y-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292A26]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Kualifikasi & Persyaratan Kandidat (Responsive Definition List, no forced table scroll) */}
            <section className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
              <h2 className="heading-card text-[#292A26]">
                Persyaratan &amp; Kualifikasi
              </h2>

              <dl className="mt-5 divide-y divide-[#DDD7CA] text-sm">
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Jenis Kelamin</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.genderRequirement ?? "Belum tersedia"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Rentang Usia</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.ageRange ?? "Belum tersedia"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Pendidikan</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.education ?? "Belum tersedia"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Pengalaman</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.experience ?? "Belum tersedia"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Bahasa</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.languageRequirement ?? "Belum tersedia"}
                  </dd>
                </div>
              </dl>

              <h3 className="mt-6 font-serif text-lg font-semibold text-[#292A26]">
                Rincian Kualifikasi Tambahan
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#292A26]">
                {job.qualificationsList.map((q) => (
                  <li key={q} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263B2D]" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Fasilitas, Jam Kerja, Kontrak & Biaya */}
            <section className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
              <h2 className="heading-card text-[#292A26]">
                Ketentuan Kerja, Fasilitas &amp; Biaya Penempatan
              </h2>

              <dl className="mt-5 divide-y divide-[#DDD7CA] text-sm">
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Jam Kerja</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.workingHours ?? "Mengacu perjanjian kerja resmi"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">Masa Kontrak</dt>
                  <dd className="mt-1 text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.contractDuration ?? "Mengacu perjanjian kerja resmi"}
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5E5D57]">
                    Informasi Biaya Penempatan
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#292A26] sm:col-span-2 sm:mt-0">
                    {job.placementCostInfo}
                  </dd>
                </div>
              </dl>

              <h3 className="mt-6 font-serif text-lg font-semibold text-[#292A26]">
                Fasilitas &amp; Jaminan
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#292A26]">
                {job.facilities.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5842]"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-serif text-lg font-semibold text-[#292A26]">
                Dokumen Persyaratan
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#292A26]">
                {job.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5E5D57]"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar — Verification & WhatsApp Consultation CTA */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 lg:sticky lg:top-24">
              <div className="flex items-center gap-2 text-[#263B2D]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-lg font-semibold text-[#292A26]">
                  Verifikasi &amp; Konsultasi
                </h2>
              </div>

              <dl className="mt-4 space-y-3 border-y border-[#DDD7CA] py-4 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    Nomor SIP2MI
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#292A26]">
                    {job.sip2miNumber ?? "Belum tersedia / menunggu verifikasi"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    Terakhir Diverifikasi
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#292A26]">
                    {formatDateID(job.lastVerifiedAt)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    Masa Berlaku Lowongan
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#292A26]">
                    {formatDateID(job.validUntil)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#5E5D57]">
                    Status Perekrutan
                  </dt>
                  <dd className="mt-1">
                    <StatusBadge status={job.publicationStatus} />
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3">
                {!isClosed && !isExpired ? (
                  <WhatsAppButton
                    context={{
                      type: "job",
                      jobTitle: job.title,
                      countryName: job.country,
                    }}
                    label="Hubungi via WhatsApp"
                    unconfiguredLabel="Konsultasi via Halaman Kontak"
                    fullWidth
                  />
                ) : (
                  <Link
                    href="/lowongan"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#F7F4ED] hover:bg-[#1F3327]"
                  >
                    Cari Lowongan Lainnya
                  </Link>
                )}

                <Link
                  href={`/negara-tujuan/${job.countrySlug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-4 py-2 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
                >
                  Panduan Negara {job.country}
                </Link>

                <Link
                  href="/prosedur-penempatan"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#DDD7CA] bg-white px-4 py-2 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#F7F4ED]"
                >
                  Prosedur &amp; Transparansi Biaya
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#5E5D57]">
                Website ini tidak menerima unggahan KTP, paspor, atau berkas
                lamaran secara online. Seluruh verifikasi berkas dilakukan resmi
                bersama petugas perusahaan.
              </p>

              <div className="mt-4 border-t border-[#DDD7CA] pt-4">
                <a
                  href={siteConfig.legalitas.officialVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
                >
                  Cek daftar P3MI resmi di SISKOP2MI &rarr;
                </a>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8">
          <Link
            href="/lowongan"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#263B2D] hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Daftar Lowongan</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
