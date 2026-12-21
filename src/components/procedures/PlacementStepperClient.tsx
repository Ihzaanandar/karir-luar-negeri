"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import type { PlacementStep } from "@/data/procedures";
import { cn } from "@/lib/utils";

interface PlacementStepperClientProps {
  steps: PlacementStep[];
  compactMode?: boolean;
}

export function PlacementStepperClient({
  steps,
  compactMode = false,
}: PlacementStepperClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] ?? steps[0];

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Left: Clickable Step Index */}
      <div className="lg:col-span-5">
        <div
          role="tablist"
          aria-label="Tahapan penempatan kerja"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
        >
          {steps.map((step, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "flex min-h-[54px] items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200",
                  active
                    ? "border-[#263B2D] bg-[#263B2D] text-[#F7F4ED] shadow-sm"
                    : "border-[#DDD7CA] bg-white text-[#292A26] hover:border-[#78836A] hover:bg-[#E8E1D5]/40"
                )}
              >
                <span
                  className={cn(
                    "font-serif text-base font-semibold tabular-nums",
                    active ? "text-[#E5A992]" : "text-[#954E33]"
                  )}
                >
                  0{step.stepNumber}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                  {step.title}
                </span>
                <ArrowRight
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform",
                    active
                      ? "translate-x-0.5 text-[#F7F4ED]"
                      : "text-[#77766F] opacity-60"
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Expressive Editorial Stage Panel */}
      <div className="lg:col-span-7">
        <div
          role="tabpanel"
          className="flex h-full flex-col justify-between rounded-2xl border border-[#DDD7CA] bg-white p-6 shadow-[0_20px_44px_-28px_rgba(31,51,39,0.2)] sm:p-8 lg:p-10"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD7CA] pb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F4ED] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#954E33]">
                Tahap 0{current.stepNumber} dari 0{steps.length}
              </span>
              <span className="font-serif text-3xl font-semibold text-[#DDD7CA] sm:text-4xl">
                0{current.stepNumber}
              </span>
            </div>

            <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#292A26] sm:text-[28px]">
              {current.title}
            </h3>

            <p className="mt-3 text-base font-medium leading-relaxed text-[#263B2D]">
              {current.summary}
            </p>

            <p className="editorial-prose mt-4 text-sm leading-relaxed text-[#5E5D57] sm:text-base">
              {current.details}
            </p>

            <div className="mt-6 rounded-xl border border-[#DDD7CA] bg-[#F7F4ED] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Dokumen &amp; Keluaran Tahap Ini</span>
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#292A26]">
                {current.documentsOrOutput}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD7CA] pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                aria-label="Tahap sebelumnya"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#DDD7CA] bg-white px-4 py-2 text-sm font-medium text-[#292A26] transition-colors hover:bg-[#E8E1D5] disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))
                }
                disabled={activeIndex === steps.length - 1}
                aria-label="Tahap berikutnya"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#263B2D] bg-[#263B2D] px-4 py-2 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#1F3327] disabled:opacity-40"
              >
                <span>Lanjut</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {compactMode && (
              <Link
                href="/prosedur-penempatan"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#263B2D] hover:underline underline-offset-4"
              >
                <span>Lihat Seluruh Tahapan &amp; Persyaratan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
