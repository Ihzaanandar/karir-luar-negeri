import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { faqItems } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqClient } from "@/components/faq/FaqClient";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata = buildMetadata({
  title: "Pertanyaan yang Sering Diajukan (FAQ)",
  description:
    "Jawaban lengkap mengenai legalitas P3MI (SIP3MI/SIP2MI), cara melamar kerja luar negeri yang aman, persyaratan, biaya penempatan, dan perlindungan PMI.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "FAQ" }]}
        eyebrow="Pusat Informasi"
        title="Pertanyaan yang Sering Diajukan"
        description="Pilih kategori topik untuk menemukan penjelasan mengenai legalitas perusahaan, lowongan, persyaratan, alur prosedur, biaya, serta perlindungan PMI."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <HelpCircle className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>7 Kategori Topik</span>
            </div>
            <p className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
              {faqItems.length} Tanya Jawab Terverifikasi
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Mengacu pada ketentuan KP2MI, SISKOP2MI, dan regulasi biaya
              penempatan terbaru.
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <FaqClient items={faqItems} />

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#DDD7CA] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="heading-card text-[#292A26]">
              Masih Memiliki Pertanyaan Khusus?
            </h2>
            <p className="mt-1.5 text-sm text-[#5E5D57]">
              Hubungi petugas kami melalui kanal resmi atau pelajari prosedur
              penempatan secara menyeluruh.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton
              context={{ type: "general", pageLabel: "FAQ" }}
              label="Hubungi via WhatsApp"
              unconfiguredLabel="Halaman Kontak Resmi"
            />
            <Link
              href="/prosedur-penempatan"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] hover:bg-[#E8E1D5]"
            >
              Lihat Prosedur
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
