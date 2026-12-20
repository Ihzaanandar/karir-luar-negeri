import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Scale,
} from "lucide-react";
import {
  costTransparency,
  generalRequirements,
  placementSteps,
} from "@/data/procedures";
import { buildMetadata } from "@/lib/seo";
import { formatDateID } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PlacementStepperClient } from "@/components/procedures/PlacementStepperClient";

export const metadata = buildMetadata({
  title: "Prosedur Penempatan, Persyaratan & Transparansi Biaya",
  description:
    "Alur tahapan penempatan Pekerja Migran Indonesia dari konsultasi hingga keberangkatan, persyaratan umum, serta transparansi biaya berdasarkan Permen P2MI/BP2MI No. 17 Tahun 2025.",
  path: "/prosedur-penempatan",
});

export default function ProceduresPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Prosedur & Persyaratan" }]}
        eyebrow="Panduan Resmi Calon PMI"
        title="Prosedur Penempatan, Persyaratan & Transparansi Biaya"
        description="Penempatan tenaga kerja ke luar negeri memerlukan tahapan terencana sesuai regulasi negara tujuan dan hukum ketenagakerjaan Indonesia. Telusuri setiap tahap secara interaktif di bawah ini."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <FileCheck2 className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Acuan Biaya Resmi</span>
            </div>
            <p className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
              Permen P2MI/BP2MI No. 17/2025
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Komponen biaya wajib tercantum rinci di Perjanjian Penempatan.
            </p>
            <div className="mt-4 border-t border-[#DDD7CA] pt-3">
              <a
                href="#transparansi-biaya"
                className="text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
              >
                Langsung ke Rincian Biaya &darr;
              </a>
            </div>
          </div>
        }
      />

      {/* Interactive 9-Step Explorer */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="heading-section text-[#292A26]">
              Eksplorasi 9 Tahapan Penempatan
            </h2>
            <p className="mt-2 text-sm text-[#5E5D57] sm:text-base">
              Pilih nomor tahapan untuk membaca rincian proses dan dokumen yang
              disiapkan.
            </p>
          </div>

          <PlacementStepperClient steps={placementSteps} />
        </div>
      </section>

      {/* General Requirements */}
      <section className="border-b border-[#DDD7CA] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="heading-section text-[#292A26]">
              Persyaratan Umum Calon Pekerja
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              Persyaratan khusus dapat berbeda pada tiap lowongan. Pastikan Anda
              memeriksa detail kualifikasi di halaman lowongan terkait.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {generalRequirements.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#DDD7CA] bg-[#F7F4ED] p-6"
              >
                <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#5E5D57]">
                  {group.description}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#292A26]">
                  {group.items.map((item) => (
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
            ))}
          </div>
        </div>
      </section>

      {/* Cost Transparency */}
      <section
        id="transparansi-biaya"
        className="border-b border-[#DDD7CA] bg-[#E8E1D5]/55 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4E5842]">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Transparansi Biaya Penempatan</span>
            </div>
            <h2 className="heading-section mt-2 text-[#292A26]">
              Ketentuan Biaya Mengacu pada {costTransparency.regulationName}
            </h2>
            <p className="mt-2 text-xs text-[#5E5D57]">
              Terakhir ditinjau: {formatDateID(costTransparency.lastReviewedAt)}
            </p>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#B66B4E]/45 bg-white p-4 sm:p-5">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-[#292A26]">
              {costTransparency.disclaimer}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#DDD7CA] bg-white p-6 lg:col-span-6">
              <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                Pokok Pengaturan Biaya Penempatan
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E5D57]">
                {costTransparency.summaryPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {costTransparency.components.map((comp) => (
                <div
                  key={comp.category}
                  className="rounded-2xl border border-[#DDD7CA] bg-white p-5"
                >
                  <h3 className="font-serif text-base font-semibold text-[#292A26]">
                    {comp.category}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D57]">
                    {comp.items}
                  </p>
                  <p className="mt-2.5 rounded-lg bg-[#F7F4ED] px-3 py-2 text-xs font-medium text-[#292A26]">
                    Penanggung jawab: {comp.responsiblePartyNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DDD7CA] bg-white p-5">
            <div className="text-sm text-[#5E5D57]">
              <span className="font-medium text-[#292A26]">Sumber resmi: </span>
              {costTransparency.sources.map((src, idx) => (
                <span key={src.url}>
                  {idx > 0 && " · "}
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#263B2D] underline underline-offset-4"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <WhatsAppButton
                context={{ type: "procedure" }}
                label="Konsultasi Prosedur"
                unconfiguredLabel="Halaman Kontak Resmi"
                className="rounded-full"
              />
              <Link
                href="/lowongan"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] hover:bg-[#E8E1D5]"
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
