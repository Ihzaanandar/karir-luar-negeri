import Link from "next/link";
import { ArrowRight, Briefcase, Info } from "lucide-react";
import { getPublicJobs } from "@/data/jobs";
import { siteConfig } from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { JobCatalogClient } from "@/components/jobs/JobCatalogClient";

export const metadata = buildMetadata({
  title: "Lowongan Kerja Luar Negeri",
  description:
    "Daftar informasi lowongan kerja luar negeri lengkap dengan kualifikasi, persyaratan dokumen, masa berlaku, dan status verifikasi.",
  path: "/lowongan",
});

export default function JobsPage() {
  const publicJobs = getPublicJobs();
  const activeCount = publicJobs.filter(
    (j) => j.publicationStatus === "published"
  ).length;

  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Lowongan Kerja" }]}
        eyebrow="Katalog Informasi Kerja"
        title="Lowongan Kerja Luar Negeri"
        description="Gunakan kolom pencarian dan filter untuk meninjau posisi berdasarkan negara tujuan, bidang pekerjaan, serta status perekrutan. Konsultasi dilakukan langsung tanpa membuat akun."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <Briefcase className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Ringkasan Katalog</span>
            </div>
            <p className="mt-2 font-serif text-xl font-semibold text-[#292A26]">
              {activeCount} Posisi Terbuka · {publicJobs.length} Total Entri
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Seluruh lowongan menampilkan status verifikasi, masa berlaku, dan
              panduan konsultasi resmi tanpa tombol Lamar Cepat.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-[#DDD7CA] pt-3">
              <Link
                href="/prosedur-penempatan"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
              >
                <span>Cek Alur &amp; Biaya</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {siteConfig.verificationStatus === "pending" && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#DDD7CA] bg-white p-4 text-sm text-[#5E5D57]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5842]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-[#292A26]">
                Catatan Verifikasi Data:{" "}
              </strong>
              Daftar berikut menampilkan format struktur data lowongan (termasuk
              simulasi status <em>Terbuka</em>, <em>Ditutup</em>, dan{" "}
              <em>Kedaluwarsa</em>) sambil menunggu penerbitan nomor SIP2MI dan
              konfirmasi Job Order resmi perusahaan. Entri <em>Draft</em>{" "}
              otomatis tidak ditampilkan publik.
            </p>
          </div>
        )}

        <JobCatalogClient jobs={publicJobs} />
      </div>
    </div>
  );
}
