"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Wallet } from "lucide-react";
import type { JobListing } from "@/types/job";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn, formatSalary } from "@/lib/utils";

interface InteractiveFeaturedJobsProps {
  jobs: JobListing[];
}

export function InteractiveFeaturedJobs({
  jobs,
}: InteractiveFeaturedJobsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [focusedJobId, setFocusedJobId] = useState<string | null>(
    jobs[0]?.id ?? null
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.category)));
    return ["Semua", ...unique];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (selectedCategory === "Semua") return jobs;
    return jobs.filter((j) => j.category === selectedCategory);
  }, [jobs, selectedCategory]);

  const spotlightJob =
    filteredJobs.find((j) => j.id === focusedJobId) ?? filteredJobs[0];
  const listJobs = filteredJobs.filter((j) => j.id !== spotlightJob?.id);

  return (
    <div>
      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label="Filter kategori lowongan pilihan"
        className="mt-7 flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat);
                const firstMatch =
                  cat === "Semua"
                    ? jobs[0]
                    : jobs.find((j) => j.category === cat);
                setFocusedJobId(firstMatch?.id ?? null);
              }}
              className={cn(
                "min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm",
                active
                  ? "bg-[#263B2D] text-[#F7F4ED] shadow-sm"
                  : "border border-[#DDD7CA] bg-white text-[#292A26] hover:border-[#263B2D]/40 hover:bg-[#E8E1D5]/50"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Interactive Spotlight + Selectable Rows */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {spotlightJob && (
          <article className="flex flex-col justify-between rounded-2xl bg-[#263B2D] p-7 text-[#F7F4ED] shadow-[0_20px_40px_-24px_rgba(31,51,39,0.5)] transition-all duration-300 sm:p-9 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-[#F7F4ED]/25 bg-[#1F3327] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5A992]">
                  Pratinjau · {spotlightJob.country}
                </span>
                <span className="rounded-full bg-[#F7F4ED] px-3 py-1 text-xs font-semibold text-[#263B2D]">
                  {spotlightJob.publicationStatus === "published"
                    ? "Terbuka"
                    : spotlightJob.publicationStatus === "closed"
                    ? "Ditutup"
                    : "Kedaluwarsa"}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl">
                <Link
                  href={`/lowongan/${spotlightJob.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {spotlightJob.title}
                </Link>
              </h3>

              <p className="mt-2.5 flex items-center gap-2 text-sm text-[#E8E1D5]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#E5A992]"
                  aria-hidden="true"
                />
                <span>{spotlightJob.location}</span>
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#E8E1D5]">
                {spotlightJob.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#F7F4ED]/15 bg-[#1F3327]/70 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#C5CEBA]">
                    Estimasi Kompensasi
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {formatSalary(
                      spotlightJob.salary,
                      spotlightJob.salaryRangeText,
                      spotlightJob.currency,
                      spotlightJob.salaryPeriod
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#C5CEBA]">
                    Bahasa &amp; Pendidikan
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {spotlightJob.education ?? "Sesuai syarat"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F4ED]/15 pt-5">
              <span className="text-xs text-[#C5CEBA]">
                {spotlightJob.isReferencePreview
                  ? "Format pratinjau · SIP2MI menunggu verifikasi"
                  : `SIP2MI: ${spotlightJob.sip2miNumber}`}
              </span>
              <Link
                href={`/lowongan/${spotlightJob.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F7F4ED] px-5 py-2.5 text-sm font-semibold text-[#263B2D] transition-all hover:bg-white"
              >
                <span>Buka Detail Lengkap</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}

        {/* Right: Interactive Selectable Job Cards */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          {(listJobs.length > 0 ? listJobs : filteredJobs).map((job) => {
            const isSelected = job.id === spotlightJob?.id;
            return (
              <div
                key={job.id}
                className={cn(
                  "group flex flex-1 flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-200 sm:p-6",
                  isSelected
                    ? "border-[#263B2D] ring-1 ring-[#263B2D]/20"
                    : "border-[#DDD7CA] hover:border-[#263B2D]/50 hover:shadow-sm"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#954E33]">
                      {job.country} · {job.category}
                    </span>
                    <StatusBadge
                      status={job.publicationStatus}
                      className="shrink-0"
                    />
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setFocusedJobId(job.id)}
                      className="text-left font-serif text-lg font-semibold text-[#292A26] transition-colors hover:text-[#263B2D] sm:text-xl"
                    >
                      {job.title}
                    </button>
                    <Link
                      href={`/lowongan/${job.slug}`}
                      aria-label={`Buka detail ${job.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDD7CA] bg-[#F7F4ED] text-[#263B2D] transition-colors hover:border-[#263B2D] hover:bg-[#263B2D] hover:text-[#F7F4ED]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E5D57]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#4E5842]"
                      aria-hidden="true"
                    />
                    <span>{job.location}</span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD7CA]/70 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#292A26]">
                    <Wallet
                      className="h-3.5 w-3.5 text-[#263B2D]"
                      aria-hidden="true"
                    />
                    {formatSalary(
                      job.salary,
                      job.salaryRangeText,
                      job.currency,
                      job.salaryPeriod
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFocusedJobId(job.id)}
                    className="font-semibold text-[#263B2D] hover:underline underline-offset-4"
                  >
                    Sorot di Kiri &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
