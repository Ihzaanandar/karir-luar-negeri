"use client";

import { useMemo, useState } from "react";
import { HelpCircle, Search } from "lucide-react";
import type { FaqCategory, FaqItem } from "@/types/faq";
import { Accordion } from "@/components/ui/Accordion";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";

interface FaqClientProps {
  items: FaqItem[];
}

const FAQ_CATEGORIES: Array<"Semua" | FaqCategory> = [
  "Semua",
  "Perusahaan",
  "Lowongan",
  "Persyaratan",
  "Prosedur",
  "Biaya",
  "Perlindungan",
  "Kontak",
];

export function FaqClient({ items }: FaqClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Semua" | FaqCategory>(
    "Semua"
  );
  const [query, setQuery] = useState("");

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "Semua" && item.category !== selectedCategory) {
        return false;
      }
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, selectedCategory, query]);

  return (
    <div>
      {/* Search Bar */}
      <div className="relative mb-5">
        <label htmlFor="faq-search-input" className="sr-only">
          Cari pertanyaan atau topik FAQ
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5D57]"
          aria-hidden="true"
        />
        <input
          id="faq-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ketik kata kunci, misalnya: SIP2MI, paspor, biaya, visa..."
          className="min-h-[48px] w-full rounded-xl border border-[#DDD7CA] bg-white pl-11 pr-4 text-sm text-[#292A26] placeholder:text-[#77766F] focus:border-[#263B2D]"
        />
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Kategori pertanyaan FAQ"
        className="mb-6 flex flex-wrap gap-2"
      >
        {FAQ_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "min-h-[42px] rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-[#263B2D] text-[#F7F4ED]"
                  : "border border-[#DDD7CA] bg-white text-[#292A26] hover:bg-[#E8E1D5]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {visibleItems.length > 0 ? (
        <Accordion items={visibleItems} />
      ) : (
        <EmptyState
          icon={HelpCircle}
          title="Pertanyaan Tidak Ditemukan"
          description="Belum ada topik FAQ yang cocok dengan kata kunci pencarian Anda."
          actionLabel="Tampilkan Semua FAQ"
          onActionClick={() => {
            setQuery("");
            setSelectedCategory("Semua");
          }}
        />
      )}
    </div>
  );
}
