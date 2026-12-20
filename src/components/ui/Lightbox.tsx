"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types/gallery";
import { formatDateID } from "@/lib/utils";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && items.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight" && items.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex + 1) % items.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto: ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F3327]/92 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#DDD7CA]/30 bg-[#F7F4ED] text-[#292A26] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#DDD7CA] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-[#4E5842]">
              {item.category} · {item.country}
            </p>
            <h2 className="truncate font-serif text-base font-semibold text-[#292A26] sm:text-lg">
              {item.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau foto"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DDD7CA] bg-white text-[#292A26] transition-colors hover:bg-[#E8E1D5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-[240px] flex-1 items-center justify-center bg-[#292A26]/5 p-3 sm:p-5">
          <div className="relative h-[50vh] max-h-[560px] w-full">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 95vw, 900px"
              className="object-contain"
              priority
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD7CA] bg-white/95 text-[#292A26] shadow-sm transition-colors hover:bg-[#E8E1D5]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD7CA] bg-white/95 text-[#292A26] shadow-sm transition-colors hover:bg-[#E8E1D5]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#DDD7CA] bg-white px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5D57]">
            <span>{formatDateID(item.date)}</span>
            {items.length > 1 && (
              <span>
                {activeIndex + 1} dari {items.length}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm font-medium text-[#292A26]">
            {item.caption}
          </p>
          {item.description && (
            <p className="mt-1 text-sm leading-relaxed text-[#5E5D57]">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
