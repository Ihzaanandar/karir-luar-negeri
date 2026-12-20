import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata = buildMetadata({
  title: "Kebijakan Privasi",
  description:
    "Penjelasan transparan mengenai pengelolaan data pengunjung, tidak adanya pengumpulan dokumen pelamar daring, dan kebijakan tautan eksternal.",
  path: "/kebijakan-privasi",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F7F4ED] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Kebijakan Privasi" }]} />

        <div className="rounded-lg border border-[#DDD7CA] bg-white p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4E5842]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Privasi &amp; Keamanan Pengunjung</span>
          </div>

          <h1 className="heading-hero mt-2 text-[#292A26]">
            Kebijakan Privasi
          </h1>
          <p className="mt-2 text-xs text-[#5E5D57]">
            Berlaku sesuai implementasi aktual website per 20 Desember 2026
          </p>

          <div className="editorial-prose mt-8 space-y-6 text-sm leading-relaxed text-[#292A26] sm:text-base">
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#292A26]">
                1. Prinsip Tanpa Pengumpulan Data Pelamar Secara Daring
              </h2>
              <p className="mt-2 text-[#5E5D57]">
                Website ini beroperasi sebagai portal informasi statis untuk
                menyajikan profil perusahaan, informasi lowongan kerja luar
                negeri, panduan negara tujuan, prosedur penempatan, serta
                edukasi pelindungan Pekerja Migran Indonesia (PMI). Website{" "}
                <strong className="text-[#292A26]">
                  tidak menyediakan
                </strong>{" "}
                sistem pendaftaran akun, login pengunjung, formulir lamaran,
                ataupun fitur unggah dokumen pribadi.
              </p>
              <p className="mt-2 text-[#5E5D57]">
                Oleh karena itu, website ini tidak mengumpulkan, memproses,
                atau menyimpan salinan KTP, Kartu Keluarga, paspor, informasi
                kesehatan, maupun data sensitif pengunjung di server atau basis
                data aplikasi.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#292A26]">
                2. Cookie &amp; Analitik Pengunjung
              </h2>
              <p className="mt-2 text-[#5E5D57]">
                {siteConfig.analyticsEnabled
                  ? "Layanan analitik kunjungan diaktifkan dengan persetujuan pengunjung."
                  : "Saat ini website tidak mengaktifkan Google Analytics, pelacak iklan pihak ketiga, maupun cookie pelacakan perilaku pengguna. Pencarian dan filter lowongan berjalan langsung di browser perangkat Anda menggunakan data lokal."}
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#292A26]">
                3. Komunikasi Melalui WhatsApp &amp; Tautan Eksternal
              </h2>
              <p className="mt-2 text-[#5E5D57]">
                Ketika Anda memilih tautan untuk menghubungi perusahaan melalui
                WhatsApp, Google Maps, atau membuka situs verifikasi pemerintah
                (seperti portal{" "}
                <a
                  href="https://siskop2mi.bp2mi.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#263B2D] underline underline-offset-4"
                >
                  SISKOP2MI
                </a>{" "}
                atau{" "}
                <a
                  href="https://kp2mi.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#263B2D] underline underline-offset-4"
                >
                  KP2MI
                </a>
                ), interaksi Anda pada platform eksternal tersebut tunduk pada
                kebijakan privasi masing-masing penyedia layanan.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#292A26]">
                4. Perlindungan Foto Dokumentasi
              </h2>
              <p className="mt-2 text-[#5E5D57]">
                Setiap dokumentasi kegiatan yang dipublikasikan pada halaman
                Galeri wajib memperoleh persetujuan pihak terkait serta tidak
                menampilkan identitas dokumen resmi (seperti NIK KTP, nomor
                paspor, atau data tiket pribadi).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#292A26]">
                5. Perubahan Kebijakan &amp; Pertanyaan
              </h2>
              <p className="mt-2 text-[#5E5D57]">
                Apabila di kemudian hari terdapat pembaruan layanan (misalnya
                penambahan kanal analitik yang memerlukan persetujuan cookie),
                halaman ini akan diperbarui secara terbuka. Untuk pertanyaan
                mengenai privasi, silakan kunjungi halaman{" "}
                <Link
                  href="/kontak"
                  className="font-medium text-[#263B2D] underline underline-offset-4"
                >
                  Kontak Kami
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
