import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Terjadi Kendala Saat Memuat Halaman",
  description = "Maaf, informasi yang Anda cari belum dapat ditampilkan saat ini. Anda dapat mencoba memuat ulang atau kembali ke beranda.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-xl rounded-lg border border-[#B66B4E]/35 bg-white px-6 py-10 text-center"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#B66B4E]/15 text-[#954E33]">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="heading-card text-[#292A26]">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#5E5D57]">{description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Muat Ulang</span>
          </button>
        )}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-5 py-2.5 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
