import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  fraudPrevention,
  officialHelpChannels,
  protectionReviewMeta,
  protectionStages,
  rightsAndObligations,
} from "@/data/protection";
import { buildMetadata } from "@/lib/seo";
import { formatDateID } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Perlindungan PMI & Pencegahan Penipuan",
  description:
    "Informasi hak dan kewajiban Pekerja Migran Indonesia, perlindungan sebelum, selama, dan sesudah bekerja, pencegahan penipuan, serta saluran pengaduan resmi KP2MI dan SISKOP2MI.",
  path: "/perlindungan-pmi",
});

export default function ProtectionPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Perlindungan PMI" }]}
        eyebrow="Edukasi & Pelindungan Pekerja"
        title="Perlindungan Pekerja Migran Indonesia"
        description="Setiap calon pekerja dan keluarga berhak memahami pelindungan hukum, keselamatan kerja, isi kontrak, serta saluran pengaduan resmi sebelum berangkat ke luar negeri."
        meta={
          <p className="text-xs text-[#5E5D57]">
            Acuan: {protectionReviewMeta.legalBasis} · Ditinjau{" "}
            {formatDateID(protectionReviewMeta.lastReviewedAt)}
          </p>
        }
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-[#263B2D] p-5 text-[#F7F4ED] shadow-sm">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Pengaduan Resmi KP2MI</span>
            </div>
            <p className="mt-2 font-serif text-xl font-semibold text-white">
              Call Center 0800-1000
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#E8E1D5]">
              Layanan bebas pulsa dalam negeri · Luar negeri +6221-29244800 ·
              WhatsApp 0811-8080-141.
            </p>
          </div>
        }
      />

      {/* Rights & Obligations */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
            <h2 className="heading-card text-[#292A26]">
              Hak Pekerja Migran Indonesia
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              {rightsAndObligations.rights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#263B2D]"
                    aria-hidden="true"
                  />
                  <span className="text-[#292A26]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-8">
            <h2 className="heading-card text-[#292A26]">
              Kewajiban Pekerja Migran Indonesia
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              {rightsAndObligations.obligations.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#4E5842]"
                    aria-hidden="true"
                  />
                  <span className="text-[#292A26]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 Stages of Protection */}
      <section className="border-b border-[#DDD7CA] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-section text-[#292A26]">
            Cakupan Perlindungan Menyeluruh
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5E5D57] sm:text-base">
            Pelindungan hukum dan keselamatan mencakup tiga fase utama sejak di
            Indonesia hingga kembali ke tanah air.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {protectionStages.map((stage) => (
              <div
                key={stage.title}
                className="rounded-lg border border-[#DDD7CA] bg-[#F7F4ED] p-6"
              >
                <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">
                  {stage.description}
                </p>
                <ul className="mt-4 space-y-2.5 border-t border-[#DDD7CA] pt-4 text-sm text-[#292A26]">
                  {stage.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263B2D]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waspada Penipuan Section */}
      <section
        id="waspada-penipuan"
        className="border-b border-[#DDD7CA] bg-[#E8E1D5]/55 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-1 h-6 w-6 shrink-0 text-[#954E33]"
              aria-hidden="true"
            />
            <div>
              <h2 className="heading-section text-[#292A26]">
                {fraudPrevention.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5E5D57] sm:text-base">
                {fraudPrevention.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {fraudPrevention.redFlags.map((flag) => (
                <div
                  key={flag.title}
                  className="rounded-lg border border-[#B66B4E]/35 bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#954E33]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#292A26]">
                        {flag.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5E5D57]">
                        {flag.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#DDD7CA] bg-[#263B2D] p-6 text-[#F7F4ED] dark-surface lg:col-span-5">
              <h3 className="font-serif text-xl font-semibold text-[#F7F4ED]">
                Langkah Pemeriksaan Mandiri Sebelum Mendaftar
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#E8E1D5]">
                {fraudPrevention.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C5CEBA]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href="https://siskop2mi.bp2mi.go.id/profil/lembaga/list_lembaga/p3mi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#F7F4ED] px-4 py-2.5 text-sm font-medium text-[#263B2D] hover:bg-[#E8E1D5]"
                >
                  <span>Cek Direktori P3MI di SISKOP2MI</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Help & Complaint Channels */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#263B2D]">
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            <h2 className="heading-section text-[#292A26]">
              Pusat Bantuan &amp; Pengaduan Resmi Pemerintah
            </h2>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-[#5E5D57] sm:text-base">
            Simpan kontak resmi instansi pemerintah berikut sebagai rujukan bagi
            calon pekerja maupun keluarga di Indonesia.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {officialHelpChannels.map((ch) => (
              <div
                key={ch.name}
                className="flex flex-col justify-between rounded-lg border border-[#DDD7CA] bg-white p-6"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#292A26]">
                    {ch.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4E5842]">
                    {ch.role}
                  </p>
                  <p className="mt-3 rounded bg-[#F7F4ED] px-3 py-2 text-sm font-semibold text-[#292A26]">
                    {ch.contact}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
                    {ch.notes}
                  </p>
                </div>
                {ch.url && (
                  <div className="mt-4 pt-3 border-t border-[#DDD7CA]/70">
                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#263B2D] underline underline-offset-4 hover:text-[#1F3327]"
                    >
                      <span>Buka Situs Resmi</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/kontak"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#263B2D] bg-white px-6 py-2.5 text-sm font-medium text-[#263B2D] hover:bg-[#263B2D] hover:text-[#F7F4ED]"
            >
              Lihat Kontak Resmi Perusahaan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
