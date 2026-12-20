"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Compass, MessageSquareText, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
  Icon: typeof MessageSquareText;
}

const SLIDES: HeroSlide[] = [
  {
    id: "konsultasi",
    tabLabel: "01 · Konsultasi",
    eyebrow: "Pendampingan Terbuka",
    title: "Penjelasan Kontrak, Syarat & Biaya Sebelum Berangkat",
    description:
      "Calon pekerja dan keluarga diajak memahami rincian pekerjaan secara utuh tanpa registrasi akun atau unggah dokumen online.",
    imageSrc: "/images/hero/hero-consultation.jpg",
    imageAlt:
      "Konsultasi persiapan kerja luar negeri yang hangat dan terbuka bagi calon pekerja Indonesia",
    href: "/prosedur-penempatan",
    ctaLabel: "Pelajari 9 Tahapan",
    Icon: MessageSquareText,
  },
  {
    id: "negara",
    tabLabel: "02 · Negara Tujuan",
    eyebrow: "Panduan Wilayah Kerja",
    title: "Mengenal Budaya Kerja & Aturan di 5 Negara Tujuan",
    description:
      "Telusuri sektor pekerjaan, sistem upah, keselamatan kerja, serta kontak resmi KBRI/KDEI sebelum menentukan pilihan.",
    imageSrc: "/images/countries/jepang.jpg",
    imageAlt: "Pemandangan kawasan perkotaan modern Tokyo, Jepang",
    href: "/negara-tujuan",
    ctaLabel: "Jelajahi 5 Negara",
    Icon: Compass,
  },
  {
    id: "perlindungan",
    tabLabel: "03 · Perlindungan",
    eyebrow: "Edukasi Anti-Calo",
    title: "Verifikasi Izin SIP3MI & SIP2MI Secara Mandiri",
    description:
      "Kenali ciri penipuan perekrutan ilegal dan akses langsung saluran pengaduan resmi KP2MI (0800-1000) serta SISKOP2MI.",
    imageSrc: "/images/company/office-consultation.jpg",
    imageAlt: "Ruang diskusi profesional untuk pendampingan calon pekerja",
    href: "/perlindungan-pmi",
    ctaLabel: "Pusat Perlindungan",
    Icon: ShieldCheck,
  },
];

export function InteractiveHeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex];

  return (
    <div className="space-y-4">
      {/* Interactive Slide Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Sorotan informasi utama"
        className="grid grid-cols-3 gap-2 rounded-2xl border border-[#DDD7CA] bg-white p-1.5 shadow-sm"
      >
        {SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          const Icon = slide.Icon;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px]",
                active
                  ? "bg-[#263B2D] text-[#F7F4ED] shadow-sm"
                  : "text-[#5E5D57] hover:bg-[#F7F4ED] hover:text-[#292A26]"
              )}
            >
              <Icon className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
              <span className="truncate">{slide.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Framed Visual Card */}
      <div className="overflow-hidden rounded-2xl border border-[#DDD7CA] bg-white p-2.5 shadow-[0_24px_48px_-24px_rgba(31,51,39,0.28)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E8E1D5]">
          <Image
            key={current.imageSrc}
            src={current.imageSrc}
            alt={current.imageAlt}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover transition-transform duration-700 ease-out"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#18281F]/80 via-[#18281F]/15 to-transparent"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[#F7F4ED]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A992]">
                {current.eyebrow}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold leading-snug text-white sm:text-xl">
                {current.title}
              </p>
            </div>
            <Link
              href={current.href}
              aria-label={current.ctaLabel}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F7F4ED] text-[#263B2D] transition-transform hover:scale-105"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 px-2 pb-1.5 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-[#5E5D57] sm:max-w-md">
            {current.description}
          </p>
          <Link
            href={current.href}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4"
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
