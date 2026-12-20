import { CheckCircle2, Clock, Info, XCircle } from "lucide-react";
import type { JobPublicationStatus } from "@/types/job";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: JobPublicationStatus;
  className?: string;
}

const STATUS_MAP: Record<
  Exclude<JobPublicationStatus, "draft">,
  {
    label: string;
    styles: string;
    Icon: typeof CheckCircle2;
  }
> = {
  published: {
    label: "Terbuka",
    styles: "border-[#263B2D]/25 bg-[#263B2D]/10 text-[#1F3327]",
    Icon: CheckCircle2,
  },
  closed: {
    label: "Ditutup",
    styles: "border-[#77766F]/30 bg-[#E8E1D5] text-[#292A26]",
    Icon: XCircle,
  },
  expired: {
    label: "Kedaluwarsa",
    styles: "border-[#B66B4E]/35 bg-[#B66B4E]/12 text-[#954E33]",
    Icon: Clock,
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  if (status === "draft") return null;
  const config = STATUS_MAP[status];
  const Icon = config.Icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        config.styles,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}

export function VerificationNoteBadge({
  label = "Pratinjau Struktur",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-2.5 py-1 text-xs font-medium text-[#5E5D57]",
        className
      )}
    >
      <Info className="h-3.5 w-3.5 shrink-0 text-[#4E5842]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
