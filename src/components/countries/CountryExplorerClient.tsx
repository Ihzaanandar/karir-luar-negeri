"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building, Coins, Globe2, Languages } from "lucide-react";
import type { DestinationCountry } from "@/types/country";
import { cn } from "@/lib/utils";

interface CountryExplorerClientProps {
  countries: DestinationCountry[];
}

export function CountryExplorerClient({
  countries,
}: CountryExplorerClientProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>("Semua");

  const regions = useMemo(() => {
    const unique = Array.from(new Set(countries.map((c) => c.region)));
    return ["Semua", ...unique];
  }, [countries]);

  const filteredCountries = useMemo(() => {
    if (selectedRegion === "Semua") return countries;
    return countries.filter((c) => c.region === selectedRegion);
  }, [countries, selectedRegion]);

  return (
    <div>
      {/* Interactive Filter & Quick Facts Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#DDD7CA] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div
          role="tablist"
          aria-label="Filter wilayah negara tujuan"
          className="flex flex-wrap gap-2"
        >
          {regions.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRegion(region)}
                className={cn(
                  "min-h-[42px] rounded-full px-4 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-[#263B2D] text-[#F7F4ED]"
                    : "bg-[#F7F4ED] text-[#292A26] hover:bg-[#E8E1D5]"
                )}
              >
                {region === "Semua" ? "Semua Wilayah" : region}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#5E5D57]">
          Menampilkan <strong className="text-[#292A26]">{filteredCountries.length}</strong>{" "}
          panduan negara · Mengacu KBRI/KDEI &amp; KP2MI
        </p>
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {filteredCountries.map((country, idx) => {
          // Asymmetric bento spans when showing all 5: first two take 7 & 5 cols, rest take 4 cols each
          const isWideHero =
            filteredCountries.length >= 4 && idx === 0;
          const isSecondFeature =
            filteredCountries.length >= 4 && idx === 1;
          const colSpanClass = isWideHero
            ? "lg:col-span-7"
            : isSecondFeature
            ? "lg:col-span-5"
            : filteredCountries.length === 1
            ? "lg:col-span-12"
            : filteredCountries.length === 2
            ? "lg:col-span-6"
            : "lg:col-span-4";

          return (
            <article
              key={country.slug}
              className={cn(
                "group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-[#DDD7CA] bg-[#1F3327] sm:min-h-[420px]",
                colSpanClass
              )}
            >
              <Image
                src={country.heroImage}
                alt={country.heroImageAlt}
                fill
                sizes={
                  isWideHero
                    ? "(max-width: 1024px) 100vw, 58vw"
                    : "(max-width: 1024px) 100vw, 35vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#16251C] via-[#1F3327]/72 to-[#1F3327]/15 transition-opacity duration-300 group-hover:via-[#1F3327]/78"
              />

              {/* Top floating metadata */}
              <div className="relative z-10 flex items-center justify-between gap-2 p-5 sm:p-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F4ED]/25 bg-[#1F3327]/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F4ED] backdrop-blur-xs">
                  <Globe2
                    className="h-3.5 w-3.5 text-[#E5A992]"
                    aria-hidden="true"
                  />
                  {country.region}
                </span>
                <span className="rounded-full border border-[#F7F4ED]/20 bg-[#F7F4ED]/12 px-3 py-1 text-[11px] font-medium text-[#F7F4ED] backdrop-blur-xs">
                  {country.programConfirmedByCompany
                    ? "Program Terkonfirmasi"
                    : "Panduan Referensi"}
                </span>
              </div>

              {/* Bottom editorial content */}
              <div className="relative z-10 mt-auto p-5 pt-16 text-[#F7F4ED] sm:p-7 sm:pt-20">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  <Link href={`/negara-tujuan/${country.slug}`}>
                    {country.name}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-[#E8E1D5]">
                  {country.shortDescription}
                </p>

                {/* Key Info Pills */}
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#F7F4ED]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-2.5 py-1">
                    <Languages className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
                    {country.generalInfo.language}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-2.5 py-1">
                    <Coins className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
                    {country.generalInfo.currency}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/20 bg-[#F7F4ED]/10 px-2.5 py-1">
                    <Building className="h-3.5 w-3.5 text-[#E5A992]" aria-hidden="true" />
                    {country.embassyInfo.name.split(" (")[0]}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F7F4ED]/20 pt-4">
                  <span className="text-xs text-[#E8E1D5]">
                    {country.jobSectors.length} sektor pekerjaan utama
                  </span>
                  <Link
                    href={`/negara-tujuan/${country.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F7F4ED] px-4 py-2 text-xs font-semibold text-[#263B2D] transition-all group-hover:bg-white sm:text-sm"
                  >
                    <span>Pelajari Negara</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
