"use client";

import { useMemo, useState } from "react";
import { Briefcase, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type { JobListing } from "@/types/job";
import { JobCard } from "@/components/jobs/JobCard";
import { EmptyState } from "@/components/ui/EmptyState";

interface JobCatalogClientProps {
  jobs: JobListing[];
  initialCountry?: string;
}

const STATUS_OPTIONS = [
  { value: "all", label: "Semua Status" },
  { value: "published", label: "Terbuka" },
  { value: "closed", label: "Ditutup" },
  { value: "expired", label: "Kedaluwarsa" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Pembaruan Terbaru" },
  { value: "expiring", label: "Masa Berlaku Terdekat" },
  { value: "title", label: "Nama Pekerjaan (A–Z)" },
];

export function JobCatalogClient({
  jobs,
  initialCountry = "all",
}: JobCatalogClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const countries = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.country)));
    return unique.sort((a, b) => a.localeCompare(b, "id"));
  }, [jobs]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.category)));
    return unique.sort((a, b) => a.localeCompare(b, "id"));
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      if (job.publicationStatus === "draft") return false;

      if (
        selectedCountry !== "all" &&
        job.country.toLowerCase() !== selectedCountry.toLowerCase() &&
        job.countrySlug !== selectedCountry
      ) {
        return false;
      }

      if (selectedCategory !== "all" && job.category !== selectedCategory) {
        return false;
      }

      if (selectedStatus !== "all" && job.publicationStatus !== selectedStatus) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = [
          job.title,
          job.country,
          job.location,
          job.category,
          job.qualification,
          job.description,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title, "id");
      }
      if (sortBy === "expiring") {
        return a.validUntil.localeCompare(b.validUntil);
      }
      return b.lastVerifiedAt.localeCompare(a.lastVerifiedAt);
    });
  }, [jobs, query, selectedCountry, selectedCategory, selectedStatus, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCountry !== "all" ||
    selectedCategory !== "all" ||
    selectedStatus !== "all" ||
    sortBy !== "newest";

  function clearFilters() {
    setQuery("");
    setSelectedCountry("all");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setSortBy("newest");
  }

  return (
    <div>
      {/* Search & Filter Toolbar */}
      <div className="rounded-lg border border-[#DDD7CA] bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="job-search-input" className="sr-only">
              Cari nama pekerjaan atau lokasi
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5D57]"
              aria-hidden="true"
            />
            <input
              id="job-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari posisi, negara, kota, atau kualifikasi..."
              className="min-h-[46px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 pl-10 pr-4 text-sm text-[#292A26] placeholder:text-[#77766F] focus:border-[#263B2D] focus:bg-white"
            />
          </div>

          {/* Mobile Filter Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFilterOpen((prev) => !prev)}
              aria-expanded={mobileFilterOpen}
              aria-controls="job-filter-panel"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[#DDD7CA] bg-[#F7F4ED] px-4 py-2 text-sm font-medium text-[#292A26] hover:bg-[#E8E1D5]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>{mobileFilterOpen ? "Tutup Filter" : "Filter & Urutkan"}</span>
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Hapus semua filter"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DDD7CA] px-3 text-sm font-medium text-[#954E33] hover:bg-[#F7F4ED]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls (Always visible on md+, collapsible on mobile) */}
        <div
          id="job-filter-panel"
          className={`${
            mobileFilterOpen ? "mt-4 grid" : "hidden md:mt-4 md:grid"
          } grid-cols-1 gap-3 border-t border-[#DDD7CA]/70 pt-4 sm:grid-cols-2 lg:grid-cols-4`}
        >
          <div>
            <label
              htmlFor="filter-country"
              className="mb-1.5 block text-xs font-medium text-[#5E5D57]"
            >
              Negara Tujuan
            </label>
            <select
              id="filter-country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 px-3 text-sm text-[#292A26] focus:border-[#263B2D] focus:bg-white"
            >
              <option value="all">Semua Negara</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-category"
              className="mb-1.5 block text-xs font-medium text-[#5E5D57]"
            >
              Kategori Bidang
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 px-3 text-sm text-[#292A26] focus:border-[#263B2D] focus:bg-white"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-status"
              className="mb-1.5 block text-xs font-medium text-[#5E5D57]"
            >
              Status Lowongan
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 px-3 text-sm text-[#292A26] focus:border-[#263B2D] focus:bg-white"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-jobs"
              className="mb-1.5 block text-xs font-medium text-[#5E5D57]"
            >
              Urutkan
            </label>
            <select
              id="sort-jobs"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 px-3 text-sm text-[#292A26] focus:border-[#263B2D] focus:bg-white"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary & Clear Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD7CA]/70 pt-3 text-xs text-[#5E5D57]">
          <p aria-live="polite">
            Menampilkan <strong className="text-[#292A26]">{filteredJobs.length}</strong> dari{" "}
            <strong className="text-[#292A26]">{jobs.length}</strong> data lowongan
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded px-2 font-medium text-[#954E33] hover:bg-[#F7F4ED] hover:underline underline-offset-4"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hapus Filter</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-8">
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Briefcase}
            title="Tidak Ada Lowongan yang Sesuai"
            description="Belum ada posisi pekerjaan yang cocok dengan kata kunci atau filter yang dipilih. Anda dapat mengatur ulang filter atau menghubungi tim kami untuk menanyakan ketersediaan posisi terbaru."
            actionLabel={hasActiveFilters ? "Reset Semua Filter" : "Hubungi Kami"}
            onActionClick={hasActiveFilters ? clearFilters : undefined}
            actionHref={hasActiveFilters ? undefined : "/kontak"}
          />
        )}
      </div>
    </div>
  );
}
