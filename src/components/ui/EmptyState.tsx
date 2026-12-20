import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = FolderOpen,
  actionLabel,
  actionHref,
  onActionClick,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[#DDD7CA] bg-white px-6 py-12 text-center sm:px-10",
        className
      )}
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#DDD7CA] bg-[#F7F4ED] text-[#263B2D]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="heading-card text-[#292A26]">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5E5D57]">
        {description}
      </p>
      {actionLabel && actionHref && (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#263B2D] hover:text-[#F7F4ED]"
          >
            {actionLabel}
          </Link>
        </div>
      )}
      {actionLabel && onActionClick && !actionHref && (
        <div className="mt-6">
          <button
            type="button"
            onClick={onActionClick}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#263B2D] px-5 py-2.5 text-sm font-medium text-[#263B2D] transition-colors hover:bg-[#263B2D] hover:text-[#F7F4ED]"
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}
