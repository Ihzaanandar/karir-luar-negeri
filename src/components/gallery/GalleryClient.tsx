"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Camera, Calendar, MapPin } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/types/gallery";
import { EmptyState } from "@/components/ui/EmptyState";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn, formatDateID } from "@/lib/utils";

interface GalleryClientProps {
  items: GalleryItem[];
}

const CATEGORIES: Array<"Semua" | GalleryCategory> = [
  "Semua",
  "Keberangkatan",
  "Pelatihan",
  "Pelepasan Pekerja",
  "Kegiatan Perusahaan",
  "Dokumentasi Lainnya",
];

export function GalleryClient({ items }: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | GalleryCategory
  >("Semua");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const verifiedItems = useMemo(
    () =>
      items.filter(
        (item) => item.isAuthenticCompanyDoc && item.consentObtained
      ),
    [items]
  );

  const countries = useMemo(() => {
    const unique = Array.from(new Set(verifiedItems.map((i) => i.country)));
    return unique.sort((a, b) => a.localeCompare(b, "id"));
  }, [verifiedItems]);

  const filteredItems = useMemo(() => {
    return verifiedItems.filter((item) => {
      if (selectedCategory !== "Semua" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedCountry !== "all" && item.country !== selectedCountry) {
        return false;
      }
      return true;
    });
  }, [verifiedItems, selectedCategory, selectedCountry]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-lg border border-[#DDD7CA] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori dokumentasi"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "min-h-[42px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#263B2D] text-[#F7F4ED]"
                      : "border border-[#DDD7CA] bg-[#F7F4ED]/60 text-[#292A26] hover:bg-[#E8E1D5]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-56">
            <label htmlFor="gallery-country-filter" className="sr-only">
              Filter berdasarkan negara
            </label>
            <select
              id="gallery-country-filter"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setLightboxIndex(null);
              }}
              disabled={countries.length === 0}
              className="min-h-[44px] w-full rounded-md border border-[#DDD7CA] bg-[#F7F4ED]/60 px-3 text-sm text-[#292A26] disabled:opacity-60"
            >
              <option value="all">Semua Negara</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Gallery Grid or Honest Empty State */}
      <div className="mt-8">
        {verifiedItems.length === 0 ? (
          <EmptyState
            icon={Camera}
            title="Dokumentasi Resmi Perusahaan Belum Dipublikasikan"
            description="Demi menjaga keaslian bukti kegiatan dan melindungi privasi dokumen pribadi pekerja, galeri ini hanya menampilkan foto dokumentasi asli perusahaan yang telah memperoleh persetujuan publikasi—tanpa menggunakan foto stok maupun gambar rekayasa."
            actionLabel="Lihat Prosedur Penempatan"
            actionHref="/prosedur-penempatan"
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon={Camera}
            title="Belum Ada Foto pada Kategori Ini"
            description="Tidak ditemukan dokumentasi untuk filter kategori atau negara yang dipilih."
            actionLabel="Tampilkan Semua Kategori"
            onActionClick={() => {
              setSelectedCategory("Semua");
              setSelectedCountry("all");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-lg border border-[#DDD7CA] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Perbesar foto: ${item.title}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#E8E1D5] text-left"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5E5D57]">
                    <span className="font-medium text-[#4E5842]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.country}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatDateID(item.date)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-base font-semibold text-[#292A26]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5E5D57]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
