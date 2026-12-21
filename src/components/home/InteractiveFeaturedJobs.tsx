"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Wallet } from "lucide-react";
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
  const secondaryJobs = filteredJobs
    .filter((j) => j.id !== spotlightJob?.id)
    .slice(0, 2);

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

      {/* Top Horizontal Dark Spotlight Card (inspired by jobimpian.com Job Variation) */}
      {spotlightJob && (
        <article className="mt-7 overflow-hidden rounded-2xl bg-[#1F3327] p-6 text-[#F7F4ED] shadow-[0_20px_44px_-24px_rgba(31,51,39,0.55)] sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#B66B4E] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  Posisi Sorotan · {spotlightJob.country}
                </span>
                <span className="rounded-md border border-[#F7F4ED]/25 px-3 py-1 text-xs font-medium text-[#E8E1D5]">
                  {spotlightJob.category}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl">
                <Link
                  href={`/lowongan/${spotlightJob.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {spotlightJob.title}
                </Link>
              </h3>

              <p className="mt-2 flex items-center gap-2 text-sm text-[#E8E1D5]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#E5A992]"
                  aria-hidden="true"
                />
                <span>{spotlightJob.location}</span>
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
                {spotlightJob.description}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#F7F4ED]/15 bg-[#263B2D]/85 p-5 sm:p-6 lg:col-span-5">
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#C5CEBA]">
                    Estimasi Kompensasi
                  </p>
                  <p className="mt-0.5 font-semibold text-white">
                    {formatSalary(
                      spotlightJob.salary,
                      spotlightJob.salaryRangeText,
                      spotlightJob.currency,
                      spotlightJob.salaryPeriod
                    )}
                  </p>
                </div>
                <div className="border-t border-[#F7F4ED]/15 pt-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#C5CEBA]">
                    Kualifikasi Singkat
                  </p>
                  <p className="mt-0.5 text-[#E8E1D5]">
                    {spotlightJob.qualification}
                  </p>
                </div>
              </div>

              <Link
                href={`/lowongan/${spotlightJob.slug}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#F7F4ED] px-5 py-2.5 text-sm font-semibold text-[#263B2D] transition-colors hover:bg-white"
              >
                <span>Lihat Detail &amp; Persyaratan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Bottom 2 Side-by-Side Tinted Cards with Bold Bottom Accent Borders */}
      {secondaryJobs.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryJobs.map((job, idx) => (
            <article
              key={job.id}
              className={cn(
                "group flex flex-col justify-between rounded-2xl border border-[#DDD7CA] border-b-4 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7",
                idx % 2 === 0
                  ? "border-b-[#263B2D]"
                  : "border-b-[#B66B4E]"
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#954E33]">
                    {job.country} · {job.category}
                  </span>
                  <StatusBadge status={job.publicationStatus} className="shrink-0" />
                </div>

                <h3 className="mt-3 font-serif text-xl font-semibold text-[#292A26] group-hover:text-[#263B2D]">
                  <Link href={`/lowongan/${job.slug}`}>{job.title}</Link>
                </h3>

                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#5E5D57]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#4E5842]"
                    aria-hidden="true"
                  />
                  <span>{job.location}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5E5D57]">
                  {job.qualification}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD7CA]/80 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#292A26]">
                  <Wallet className="h-3.5 w-3.5 text-[#263B2D]" aria-hidden="true" />
                  {formatSalary(
                    job.salary,
                    job.salaryRangeText,
                    job.currency,
                    job.salaryPeriod
                  )}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFocusedJobId(job.id)}
                    className="text-xs font-semibold text-[#5E5D57] hover:text-[#263B2D] hover:underline underline-offset-4"
                  >
                    Sorot ke Atas
                  </button>
                  <Link
                    href={`/lowongan/${job.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#F7F4ED] px-3.5 py-2 text-xs font-semibold text-[#263B2D] transition-colors group-hover:bg-[#263B2D] group-hover:text-[#F7F4ED]"
                  >
                    <span>Detail</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
