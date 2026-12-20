"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ClipboardCheck, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistItem {
  id: string;
  label: string;
  tip: string;
}

const READINESS_ITEMS: ChecklistItem[] = [
  {
    id: "ktp-kk",
    label: "e-KTP & Kartu Keluarga (KK) dengan data sinkron di Dukcapil",
    tip: "Pastikan nama dan tanggal lahir sama persis di KTP, KK, Akta Kelahiran, dan Ijazah.",
  },
  {
    id: "izin-keluarga",
    label: "Persetujuan tertulis dari Orang Tua / Suami / Istri / Wali",
    tip: "Dukungan dan surat izin keluarga merupakan syarat wajib penempatan prosedural.",
  },
  {
    id: "ijazah",
    label: "Ijazah pendidikan terakhir & dokumen identitas asli",
    tip: "Siapkan dokumen asli untuk verifikasi tatap muka (jangan diunggah ke website sembarangan).",
  },
  {
    id: "kesehatan",
    label: "Kondisi fisik & mental siap menjalani Medical Check-Up resmi",
    tip: "Pemeriksaan kesehatan dilakukan di fasilitas medis yang diakui negara tujuan.",
  },
  {
    id: "bahasa-paspor",
    label: "Kesiapan mengikuti pelatihan bahasa/kompetensi & pengurusan paspor",
    tip: "Paspor dapat diurus menggunakan rekomendasi resmi setelah tahapan awal terpenuhi.",
  },
];

export function ReadinessChecklistClient() {
  const [checkedIds, setCheckedIds] = useState<string[]>(["ktp-kk"]);

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const percent = Math.round((checkedIds.length / READINESS_ITEMS.length) * 100);

  return (
    <div className="rounded-2xl border border-[#DDD7CA] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#954E33]">
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Simulasi Mandiri (Tanpa Simpan Data)</span>
          </div>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#292A26] sm:text-2xl">
            Cek Kesiapan Awal Sebelum Konsultasi
          </h3>
        </div>

        <div className="text-right">
          <p className="font-serif text-2xl font-semibold text-[#263B2D]">
            {checkedIds.length} / {READINESS_ITEMS.length}
          </p>
          <p className="text-xs text-[#5E5D57]">{percent}% terpenuhi</p>
        </div>
      </div>

      {/* Live Progress Bar */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E8E1D5]">
        <div
          className="h-full rounded-full bg-[#263B2D] transition-all duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="mt-6 space-y-3">
        {READINESS_ITEMS.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className={cn(
                  "flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150",
                  checked
                    ? "border-[#263B2D]/40 bg-[#F7F4ED]"
                    : "border-[#DDD7CA] bg-white hover:border-[#78836A]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                    checked
                      ? "border-[#263B2D] bg-[#263B2D] text-[#F7F4ED]"
                      : "border-[#77766F] bg-white"
                  )}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                </span>
                <div>
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      checked ? "text-[#263B2D]" : "text-[#292A26]"
                    )}
                  >
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
                    {item.tip}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD7CA] pt-5">
        <button
          type="button"
          onClick={() => setCheckedIds([])}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#5E5D57] hover:text-[#292A26]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Pilihan</span>
        </button>

        <Link
          href="/kontak"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#263B2D] px-5 py-2 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327]"
        >
          Lanjut Konsultasi Resmi
        </Link>
      </div>
    </div>
  );
}
