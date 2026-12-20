"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building, Coins, Globe2, Languages } from "lucide-react";
import type { DestinationCountry } from "@/types/country";
import { cn } from "@/lib/utils";

interface InteractiveCountryShowcaseProps {
  countries: DestinationCountry[];
}

export function InteractiveCountryShowcase({
  countries,
}: InteractiveCountryShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = countries[activeIndex] ?? countries[0];

  if (!current) return null;

  return (
    <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Clickable Country Selector List */}
      <div className="flex flex-col gap-2.5 lg:col-span-4">
        {countries.map((country, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={country.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={active}
              className={cn(
                "flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-left transition-all duration-200",
                active
                  ? "border-[#263B2D] bg-[#263B2D] text-[#F7F4ED] shadow-sm"
                  : "border-[#DDD7CA] bg-[#F7F4ED]/65 text-[#292A26] hover:border-[#78836A] hover:bg-white"
              )}
            >
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-[11px] font-semibold uppercase tracking-[0.12em]",
                    active ? "text-[#E5A992]" : "text-[#954E33]"
                  )}
                >
                  {country.region}
                </p>
                <p className="mt-0.5 font-serif text-lg font-semibold">
                  {country.name}
                </p>
              </div>
              <ArrowRight
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform",
                  active ? "translate-x-0.5 text-[#E5A992]" : "text-[#77766F]"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right: Rich Photographic Spotlight Panel */}
      <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-[#DDD7CA] bg-[#1F3327] lg:col-span-8">
        <Image
          key={current.heroImage}
          src={current.heroImage}
          alt={current.heroImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-700 ease-out"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#16251C] via-[#1F3327]/72 to-[#1F3327]/15"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F4ED]/25 bg-[#1F3327]/75 px-3 py-1 text-xs font-medium text-[#F7F4ED]">
            <Globe2 className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
            {current.region} · Ibu Kota {current.generalInfo.capital}
          </span>
          <span className="rounded-full border border-[#F7F4ED]/20 bg-[#F7F4ED]/12 px-3 py-1 text-xs font-medium text-[#F7F4ED]">
            {current.programConfirmedByCompany
              ? "Program Terkonfirmasi"
              : "Panduan Referensi"}
          </span>
        </div>

        <div className="relative z-10 mt-auto p-6 pt-12 text-[#F7F4ED] sm:p-8">
          <h3 className="font-serif text-3xl font-semibold text-white">
            {current.officialName}
          </h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#E8E1D5] sm:text-base">
            {current.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#F7F4ED]">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-3 py-1.5">
              <Languages className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
              {current.generalInfo.language}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-3 py-1.5">
              <Coins className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
              {current.generalInfo.currency}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-3 py-1.5">
              <Building className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
              {current.embassyInfo.name}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F4ED]/20 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {current.jobSectors.slice(0, 3).map((sector) => (
                <span
                  key={sector}
                  className="rounded bg-[#263B2D]/80 px-2.5 py-1 text-xs text-[#E8E1D5]"
                >
                  {sector}
                </span>
              ))}
            </div>
            <Link
              href={`/negara-tujuan/${current.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F7F4ED] px-5 py-2.5 text-sm font-semibold text-[#263B2D] transition-colors hover:bg-white"
            >
              <span>Pelajari Panduan {current.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
