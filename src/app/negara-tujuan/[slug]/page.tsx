import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Building,
  CheckCircle2,
  ExternalLink,
  Globe2,
  HeartPulse,
  Info,
  Scale,
  Train,
} from "lucide-react";
import { destinationCountries, getCountryBySlug } from "@/data/countries";
import { getPublicJobsByCountry } from "@/data/jobs";
import { buildMetadata } from "@/lib/seo";
import { formatDateID } from "@/lib/utils";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { JobCard } from "@/components/jobs/JobCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EmptyState } from "@/components/ui/EmptyState";

export function generateStaticParams() {
  return destinationCountries.map((country) => ({
    slug: country.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) {
    return buildMetadata({
      title: "Negara Tidak Ditemukan",
      description: "Informasi negara tidak tersedia.",
      path: `/negara-tujuan/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `Negara Tujuan: ${country.name}`,
    description: country.shortDescription,
    path: `/negara-tujuan/${country.slug}`,
  });
}

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);

  if (!country) {
    notFound();
  }

  const relatedJobs = getPublicJobsByCountry(country.slug);

  return (
    <div className="bg-[#F7F4ED] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Negara Tujuan", href: "/negara-tujuan" },
            { label: country.name },
          ]}
        />

        {/* Hero Split */}
        <section className="grid grid-cols-1 gap-8 rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest text-[#4E5842]">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                {country.region}
              </span>
              <span className="rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-3 py-1 font-medium text-[#5E5D57]">
                {country.programConfirmedByCompany
                  ? "Program Perusahaan Terkonfirmasi"
                  : "Referensi Negara (Menunggu Konfirmasi Program)"}
              </span>
            </div>

            <h1 className="heading-hero mt-3 text-[#292A26]">
              {country.officialName}
            </h1>
            <p className="editorial-prose mt-4 text-base leading-relaxed text-[#5E5D57]">
              {country.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                context={{ type: "country", countryName: country.name }}
                label={`Konsultasi Penempatan ${country.name}`}
                unconfiguredLabel="Kontak Resmi Perusahaan"
              />
              <span className="text-xs text-[#5E5D57]">
                Terakhir ditinjau: {formatDateID(country.lastReviewedAt)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#E8E1D5]">
              <Image
                src={country.heroImage}
                alt={country.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* General Info & Sectors */}
        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 lg:col-span-5">
            <h2 className="heading-card text-[#292A26]">Informasi Umum</h2>
            <dl className="mt-4 divide-y divide-[#DDD7CA] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5E5D57]">Ibu Kota</dt>
                <dd className="font-medium text-right text-[#292A26]">
                  {country.generalInfo.capital}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5E5D57]">Bahasa</dt>
                <dd className="font-medium text-right text-[#292A26]">
                  {country.generalInfo.language}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5E5D57]">Mata Uang</dt>
                <dd className="font-medium text-right text-[#292A26]">
                  {country.generalInfo.currency}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5E5D57]">Zona Waktu</dt>
                <dd className="font-medium text-right text-[#292A26]">
                  {country.generalInfo.timezone}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5E5D57]">Iklim</dt>
                <dd className="font-medium text-right text-[#292A26]">
                  {country.generalInfo.climate}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 lg:col-span-7">
            <h2 className="heading-card text-[#292A26]">
              Bidang Pekerjaan &amp; Peluang Kerja
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
              {country.workOpportunities}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {country.jobSectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-3 py-1.5 text-sm font-medium text-[#292A26]"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Work Culture, Labor Regulations, Health & Transport */}
        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
            <div className="flex items-center gap-2 text-[#263B2D]">
              <Info className="h-5 w-5" aria-hidden="true" />
              <h2 className="heading-card text-[#292A26]">Budaya Kerja</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5E5D57]">
              {country.workCulture.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5842]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
            <div className="flex items-center gap-2 text-[#263B2D]">
              <Scale className="h-5 w-5" aria-hidden="true" />
              <h2 className="heading-card text-[#292A26]">
                Ketentuan Ketenagakerjaan
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5E5D57]">
              {country.laborRegulations.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6">
            <div className="flex items-center gap-2 text-[#954E33]">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
              <h2 className="heading-card text-[#292A26]">
                Kesehatan &amp; Keselamatan Kerja
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5E5D57]">
              {country.healthAndSafety.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#954E33]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#DDD7CA] pt-5">
              <div className="flex items-center gap-2 text-[#263B2D]">
                <Train className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-serif text-base font-semibold text-[#292A26]">
                  Transportasi Umum
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">
                {country.transportation}
              </p>
            </div>
          </div>

          {/* KBRI / KDEI & Sources */}
          <div className="rounded-lg border border-[#DDD7CA] bg-[#E8E1D5]/55 p-6">
            <div className="flex items-center gap-2 text-[#263B2D]">
              <Building className="h-5 w-5" aria-hidden="true" />
              <h2 className="heading-card text-[#292A26]">
                Perwakilan Resmi RI (KBRI / KDEI)
              </h2>
            </div>
            <div className="mt-4 rounded-md border border-[#DDD7CA] bg-white p-4 text-sm">
              <p className="font-serif text-base font-semibold text-[#292A26]">
                {country.embassyInfo.name}
              </p>
              <p className="mt-1.5 text-[#5E5D57]">
                {country.embassyInfo.address}
              </p>
              <a
                href={country.embassyInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-medium text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
              >
                <span>Kunjungi Situs Resmi Perwakilan RI</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <h3 className="mt-6 font-serif text-base font-semibold text-[#292A26]">
              Sumber Informasi Resmi
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm">
              {country.officialSources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#5E5D57]">
              Tanggal peninjauan informasi: {formatDateID(country.lastReviewedAt)}
            </p>
          </div>
        </section>

        {/* Related Jobs */}
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="heading-section text-[#292A26]">
                Lowongan Terkait di {country.name}
              </h2>
              <p className="mt-1 text-sm text-[#5E5D57]">
                Daftar posisi yang terhubung dengan wilayah penempatan{" "}
                {country.name}.
              </p>
            </div>
            <Link
              href="/lowongan"
              className="text-sm font-medium text-[#263B2D] hover:underline underline-offset-4"
            >
              Semua Lowongan &rarr;
            </Link>
          </div>

          <div className="mt-6">
            {relatedJobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <EmptyState
                title={`Belum Ada Lowongan Aktif untuk ${country.name}`}
                description="Saat ini belum terdapat posisi terbuka untuk negara tujuan ini. Silakan konsultasikan dengan tim kami untuk menanyakan jadwal pembukaan perekrutan berikutnya."
                actionLabel="Lihat Negara Lainnya"
                actionHref="/negara-tujuan"
              />
            )}
          </div>
        </section>

        <div className="mt-10">
          <Link
            href="/negara-tujuan"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#263B2D] hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Daftar Negara Tujuan</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
