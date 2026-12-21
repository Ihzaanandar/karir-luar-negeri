import Link from "next/link";
import { ArrowLeft, Briefcase, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="rounded-lg border border-[#DDD7CA] bg-white px-6 py-12 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#954E33]">
          Halaman Tidak Ditemukan · 404
        </p>
        <h1 className="heading-section mt-3 text-[#292A26]">
          Halaman yang Anda Cari Tidak Tersedia
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5E5D57] sm:text-base">
          Tautan yang Anda buka mungkin telah diperbarui, dipindahkan, atau alamat
          yang dimasukkan belum sesuai. Silakan gunakan navigasi di bawah untuk
          melanjutkan pencarian informasi.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/tentang-kami"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#263B2D] hover:text-[#F7F4ED]"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Tentang Kami</span>
          </Link>
          <Link
            href="/negara-tujuan"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Negara Tujuan</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
