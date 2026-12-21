import Link from "next/link";
import { ArrowRight, ExternalLink, Globe2 } from "lucide-react";
import { destinationCountries } from "@/data/countries";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { CountryExplorerClient } from "@/components/countries/CountryExplorerClient";

export const metadata = buildMetadata({
  title: "Negara Tujuan Penempatan",
  description:
    "Informasi negara tujuan kerja bagi calon Pekerja Migran Indonesia: sektor pekerjaan, budaya kerja, peraturan ketenagakerjaan, keselamatan, dan perwakilan RI.",
  path: "/negara-tujuan",
});

export default function CountriesPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Negara Tujuan" }]}
        eyebrow="Panduan Wilayah Penempatan"
        title="Informasi Negara Tujuan"
        description="Kenali kondisi lingkungan kerja, aturan ketenagakerjaan, sistem transportasi, serta kantor perwakilan resmi Republik Indonesia di setiap negara sebelum memutuskan bekerja ke luar negeri."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <Globe2 className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Ringkasan Panduan</span>
            </div>
            <p className="mt-2 font-serif text-xl font-semibold text-[#292A26]">
              {destinationCountries.length} Negara Terdaftar
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Disusun dari sumber KBRI/KDEI dan KP2MI; status program aktif
              mengikuti konfirmasi perusahaan.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#DDD7CA] pt-3">
              <Link
                href="/prosedur-penempatan"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
              >
                <span>Prosedur &amp; Persyaratan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="text-[#DDD7CA]">|</span>
              <a
                href="https://siskop2mi.bp2mi.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#5E5D57] hover:text-[#263B2D] hover:underline underline-offset-4"
              >
                <span>Portal SISKOP2MI</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <CountryExplorerClient countries={destinationCountries} />
      </div>
    </div>
  );
}
