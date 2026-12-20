import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  meta?: ReactNode;
  aside?: ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  meta,
  aside,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#DDD7CA] bg-[#F7F4ED]">
      {/* Subtle architectural warm sand accent panel on desktop right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] border-l border-[#DDD7CA]/60 bg-[#E8E1D5]/45 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Breadcrumb items={breadcrumbs} />

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-9"}>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#954E33]">
              <span
                className="h-[1.5px] w-7 bg-[#B66B4E]"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </div>
            <h1 className="heading-hero mt-3 text-[#292A26]">{title}</h1>
            <p className="editorial-prose mt-3 text-base leading-relaxed text-[#5E5D57] sm:text-lg">
              {description}
            </p>
            {meta && <div className="mt-4">{meta}</div>}
          </div>

          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
