import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import type { DestinationCountry } from "@/types/country";

interface CountryCardProps {
  country: DestinationCountry;
  variant?: "editorial-overlay" | "classic";
}

export function CountryCard({
  country,
  variant = "editorial-overlay",
}: CountryCardProps) {
  if (variant === "editorial-overlay") {
    return (
      <article className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-xl border border-[#DDD7CA] bg-[#1F3327] sm:min-h-[420px]">
        <Image
          src={country.heroImage}
          alt={country.heroImageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Rich Deep Forest Green Editorial Scrim (WCAG AA/AAA compliant contrast) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#18281F] via-[#1F3327]/70 to-[#1F3327]/15 transition-opacity duration-300 group-hover:via-[#1F3327]/75"
        />

        <div className="relative z-10 p-6 text-[#F7F4ED] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-[#E8E1D5]">
              <Globe2
                className="h-3.5 w-3.5 text-[#E5A992]"
                aria-hidden="true"
              />
              {country.region}
            </span>
            <span className="rounded-full border border-[#F7F4ED]/25 bg-[#1F3327]/70 px-2.5 py-0.5 text-[11px] text-[#E8E1D5]">
              {country.programConfirmedByCompany
                ? "Program Terkonfirmasi"
                : "Panduan Referensi"}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
            <Link
              href={`/negara-tujuan/${country.slug}`}
              className="focus-visible:outline-[#F7F4ED]"
            >
              {country.name}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-[#E8E1D5]">
            {country.shortDescription}
          </p>

          <div className="mt-4 flex min-h-[60px] flex-wrap content-start gap-1.5">
            {country.jobSectors.slice(0, 2).map((sector) => (
              <span
                key={sector}
                className="rounded border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-2.5 py-1 text-xs text-[#F7F4ED]"
              >
                {sector}
              </span>
            ))}
          </div>

          <div className="mt-5 border-t border-[#F7F4ED]/20 pt-4">
            <Link
              href={`/negara-tujuan/${country.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-white transition-all group-hover:gap-3"
            >
              <span>Pelajari Ketentuan {country.name}</span>
              <ArrowRight
                className="h-4 w-4 text-[#E5A992]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#DDD7CA] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#263B2D]/45 hover:shadow-sm">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8E1D5]">
        <Image
          src={country.heroImage}
          alt={country.heroImageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E5842]">
            <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              {country.region}
            </span>
            <span className="rounded-full border border-[#DDD7CA] bg-[#F7F4ED] px-2.5 py-0.5 text-[11px] font-medium text-[#5E5D57]">
              {country.programConfirmedByCompany
                ? "Program Terkonfirmasi"
                : "Referensi Negara"}
            </span>
          </div>

          <h3 className="heading-card mt-3 text-[#292A26]">
            <Link
              href={`/negara-tujuan/${country.slug}`}
              className="hover:text-[#263B2D] hover:underline underline-offset-4"
            >
              {country.name}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-[#5E5D57]">
            {country.shortDescription}
          </p>
        </div>

        <div className="mt-5 border-t border-[#DDD7CA]/80 pt-4">
          <Link
            href={`/negara-tujuan/${country.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#263B2D] hover:text-[#1F3327] hover:underline underline-offset-4"
          >
            <span>Pelajari Ketentuan {country.name}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
