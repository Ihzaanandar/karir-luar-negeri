import Link from "next/link";
import { CheckCircle2, FileCheck2 } from "lucide-react";
import { generalRequirements, placementSteps } from "@/data/procedures";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PlacementStepperClient } from "@/components/procedures/PlacementStepperClient";

export const metadata = buildMetadata({
  title: "Prosedur & Persyaratan Penempatan",
  description:
    "Alur tahapan penempatan dari konsultasi hingga keberangkatan serta persyaratan umum peserta belajar dan kerja di luar negeri.",
  path: "/prosedur-penempatan",
});

export default function ProceduresPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Prosedur & Persyaratan" }]}
        eyebrow="Panduan Resmi"
        title="Prosedur & Persyaratan Penempatan"
        description="Penempatan ke luar negeri memerlukan tahapan terencana sesuai regulasi negara tujuan dan hukum yang berlaku. Telusuri setiap tahap secara interaktif di bawah ini."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <FileCheck2 className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Ringkasan Alur</span>
            </div>
            <p className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
              {placementSteps.length} Tahapan Terstruktur
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Usia peserta 19 – 48 tahun dengan identitas Dukcapil sinkron dan
              paspor yang masih berlaku.
            </p>
            <div className="mt-4 border-t border-[#DDD7CA] pt-3">
              <a
                href="#persyaratan-umum"
                className="text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
              >
                Lihat Persyaratan Umum &darr;
              </a>
            </div>
          </div>
        }
      />

      {/* Interactive Step Explorer */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="heading-section text-[#292A26]">
              Eksplorasi {placementSteps.length} Tahapan Penempatan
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
      <section
        id="persyaratan-umum"
        className="border-b border-[#DDD7CA] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="heading-section text-[#292A26]">
              Persyaratan Umum Peserta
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

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DDD7CA] bg-[#F7F4ED] p-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                Ingin Menanyakan Ketersediaan Posisi &amp; Estimasi Proses?
              </h3>
              <p className="mt-1 text-sm text-[#5E5D57]">
                Hubungi kontak resmi perusahaan atau lihat daftar posisi yang
                tersedia saat ini.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton
                context={{ type: "procedure" }}
                label="Konsultasi Prosedur"
                unconfiguredLabel="Halaman Kontak Resmi"
                className="rounded-full"
              />
              <Link
                href="/negara-tujuan"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDD7CA] bg-white px-5 py-2.5 text-sm font-medium text-[#292A26] hover:bg-[#E8E1D5]"
              >
                Lihat Negara Tujuan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
