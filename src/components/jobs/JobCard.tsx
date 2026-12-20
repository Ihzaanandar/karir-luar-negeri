import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Users, Wallet } from "lucide-react";
import type { JobListing } from "@/types/job";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDateID, formatSalary } from "@/lib/utils";

interface JobCardProps {
  job: JobListing;
}

export function JobCard({ job }: JobCardProps) {
  const salaryLabel = formatSalary(
    job.salary,
    job.salaryRangeText,
    job.currency,
    job.salaryPeriod
  );

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#263B2D]/45 hover:shadow-[0_12px_28px_-16px_rgba(31,51,39,0.22)] sm:p-7">
      <div>
        {/* Eyebrow & Status */}
        <div className="flex items-start justify-between gap-3">
          <span className="min-w-0 flex-1 text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-[#954E33]">
            {job.country} · {job.category}
          </span>
          <StatusBadge status={job.publicationStatus} className="shrink-0" />
        </div>

        {/* Title */}
        <h3 className="heading-card mt-3.5 text-[#292A26]">
          <Link
            href={`/lowongan/${job.slug}`}
            className="transition-colors group-hover:text-[#263B2D]"
          >
            {job.title}
          </Link>
        </h3>

        <p className="mt-2 flex items-start gap-1.5 text-sm text-[#5E5D57]">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5842]"
            aria-hidden="true"
          />
          <span>{job.location}</span>
        </p>

        {/* Refined Specification Strip */}
        <dl className="mt-5 space-y-2.5 rounded-lg border border-[#DDD7CA]/80 bg-[#F7F4ED]/75 p-3.5 text-sm">
          <div className="flex items-start gap-2.5">
            <Wallet
              className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]"
              aria-hidden="true"
            />
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5E5D57]">
                Estimasi Kompensasi
              </dt>
              <dd className="font-medium text-[#292A26]">{salaryLabel}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 border-t border-[#DDD7CA]/60 pt-2.5">
            <Users
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5842]"
              aria-hidden="true"
            />
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5E5D57]">
                Kebutuhan Kuota
              </dt>
              <dd className="text-[#292A26]">
                {job.positions !== null
                  ? `${job.positions} orang`
                  : "Menunggu konfirmasi kuota resmi"}
              </dd>
            </div>
          </div>
        </dl>

        {/* Short Qualification */}
        <p className="mt-4 text-sm leading-relaxed text-[#5E5D57]">
          <span className="font-medium text-[#292A26]">Syarat utama: </span>
          {job.qualification}
        </p>
      </div>

      {/* Footer Row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD7CA]/80 pt-4">
        <div className="flex flex-col gap-0.5 text-xs text-[#5E5D57]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Diperbarui {formatDateID(job.lastVerifiedAt)}</span>
          </span>
          {job.isReferencePreview && (
            <span className="text-[11px] text-[#77766F]">
              Format pratinjau · SIP2MI menunggu verifikasi
            </span>
          )}
        </div>

        <Link
          href={`/lowongan/${job.slug}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#F7F4ED] px-4 py-2 text-sm font-medium text-[#263B2D] ring-1 ring-[#263B2D]/25 transition-colors group-hover:bg-[#263B2D] group-hover:text-[#F7F4ED] group-hover:ring-[#263B2D]"
        >
          <span>Lihat Detail</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
