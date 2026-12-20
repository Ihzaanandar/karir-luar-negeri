"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  FileCheck2,
  HelpCircle,
  Menu,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const INFO_SUBLINKS = [
  {
    href: "/negara-tujuan",
    label: "Negara Tujuan",
    desc: "Budaya kerja, regulasi & KBRI/KDEI",
    Icon: Compass,
  },
  {
    href: "/prosedur-penempatan",
    label: "Prosedur & Persyaratan",
    desc: "Alur 9 tahap & transparansi biaya",
    Icon: FileCheck2,
  },
  {
    href: "/perlindungan-pmi",
    label: "Perlindungan PMI",
    desc: "Hak pekerja, anti-penipuan & pengaduan",
    Icon: ShieldCheck,
  },
  {
    href: "/faq",
    label: "FAQ",
    desc: "Jawaban pertanyaan paling sering diajukan",
    Icon: HelpCircle,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [infoDesktopPath, setInfoDesktopPath] = useState<string | null>(null);
  const [infoOpenMobile, setInfoOpenMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileMenuPath === pathname;
  const infoOpenDesktop = infoDesktopPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const current = prevPath === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };

  const setInfoOpenDesktop = (next: boolean | ((prev: boolean) => boolean)) => {
    setInfoDesktopPath((prevPath) => {
      const current = prevPath === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };

  const whatsappHref = getWhatsAppHref({
    type: "general",
    pageLabel: "Navigasi Utama",
  });

  const isInfoActive = INFO_SUBLINKS.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setInfoDesktopPath(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setInfoDesktopPath(null);
        setMobileMenuPath(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function isActiveLink(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD7CA] bg-[#F7F4ED]/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#263B2D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F7F4ED]"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-h-[44px] min-w-0 items-center gap-3 rounded-lg py-1 pr-2"
        >
          <Image
            src={siteConfig.logoPath}
            alt={siteConfig.shortName}
            width={38}
            height={38}
            className="h-9 w-9 shrink-0 rounded-lg transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <div className="min-w-0">
            <span className="block truncate font-serif text-base font-semibold leading-tight text-[#292A26] sm:text-[17px]">
              {siteConfig.legalEntityName ?? siteConfig.shortName}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-[#5E5D57]">
              Penempatan PMI Prosedural
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {[
            { href: "/", label: "Beranda" },
            { href: "/tentang-kami", label: "Tentang Kami" },
            { href: "/lowongan", label: "Lowongan Kerja" },
          ].map((item) => {
            const active = isActiveLink(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[42px] items-center rounded-full px-3.5 text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-[#263B2D] text-[#F7F4ED]"
                    : "text-[#292A26] hover:bg-[#E8E1D5]/80 hover:text-[#263B2D]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Rich Editorial Dropdown Informasi */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={infoOpenDesktop}
              aria-haspopup="menu"
              onClick={() => setInfoOpenDesktop((prev) => !prev)}
              className={cn(
                "inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-all duration-150",
                isInfoActive
                  ? "bg-[#263B2D] text-[#F7F4ED]"
                  : infoOpenDesktop
                  ? "bg-[#E8E1D5] text-[#263B2D]"
                  : "text-[#292A26] hover:bg-[#E8E1D5]/80 hover:text-[#263B2D]"
              )}
            >
              <span>Informasi</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  infoOpenDesktop && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {infoOpenDesktop && (
              <div
                role="menu"
                aria-label="Submenu Informasi"
                className="absolute left-0 top-full mt-2.5 w-80 rounded-2xl border border-[#DDD7CA] bg-white p-2 shadow-[0_20px_40px_-16px_rgba(31,51,39,0.22)]"
              >
                {INFO_SUBLINKS.map((item) => {
                  const active = isActiveLink(item.href);
                  const Icon = item.Icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      aria-current={active ? "page" : undefined}
                      onClick={() => setInfoOpenDesktop(false)}
                      className={cn(
                        "flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors",
                        active
                          ? "bg-[#F7F4ED] text-[#263B2D]"
                          : "text-[#292A26] hover:bg-[#F7F4ED]"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                          active
                            ? "border-[#263B2D] bg-[#263B2D] text-[#F7F4ED]"
                            : "border-[#DDD7CA] bg-white text-[#263B2D]"
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5E5D57]">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {[
            { href: "/galeri", label: "Galeri" },
            { href: "/kontak", label: "Kontak Kami" },
          ].map((item) => {
            const active = isActiveLink(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[42px] items-center rounded-full px-3.5 text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-[#263B2D] text-[#F7F4ED]"
                    : "text-[#292A26] hover:bg-[#E8E1D5]/80 hover:text-[#263B2D]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Pill CTA */}
          <div className="ml-2 pl-3 border-l border-[#DDD7CA]">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#263B2D] px-5 py-2 text-sm font-medium text-[#F7F4ED] transition-all hover:bg-[#1F3327]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Kami</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Link
                href="/kontak"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#263B2D] px-5 py-2 text-sm font-medium text-[#F7F4ED] transition-all hover:bg-[#1F3327]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Kami</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD7CA] bg-white text-[#292A26] transition-colors hover:bg-[#E8E1D5] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigasi seluler"
          className="border-t border-[#DDD7CA] bg-[#F7F4ED] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {[
              { href: "/", label: "Beranda" },
              { href: "/tentang-kami", label: "Tentang Kami" },
              { href: "/lowongan", label: "Lowongan Kerja" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActiveLink(item.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium",
                  isActiveLink(item.href)
                    ? "bg-[#263B2D] text-[#F7F4ED]"
                    : "text-[#292A26] hover:bg-[#E8E1D5]/70"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div>
              <button
                type="button"
                aria-expanded={infoOpenMobile}
                onClick={() => setInfoOpenMobile((prev) => !prev)}
                className={cn(
                  "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-base font-medium",
                  isInfoActive
                    ? "bg-[#E8E1D5] text-[#263B2D]"
                    : "text-[#292A26] hover:bg-[#E8E1D5]/70"
                )}
              >
                <span>Informasi</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    infoOpenMobile && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {infoOpenMobile && (
                <div className="mt-1 space-y-1 border-l-2 border-[#DDD7CA] pl-3 ml-3">
                  {INFO_SUBLINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActiveLink(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium",
                        isActiveLink(item.href)
                          ? "bg-[#263B2D] text-[#F7F4ED]"
                          : "text-[#5E5D57] hover:bg-[#E8E1D5]/70 hover:text-[#292A26]"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { href: "/galeri", label: "Galeri" },
              { href: "/kontak", label: "Kontak Kami" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActiveLink(item.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium",
                  isActiveLink(item.href)
                    ? "bg-[#263B2D] text-[#F7F4ED]"
                    : "text-[#292A26] hover:bg-[#E8E1D5]/70"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] px-4 py-2.5 text-sm font-medium text-[#F7F4ED] hover:bg-[#1F3327]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/kontak"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] px-4 py-2.5 text-sm font-medium text-[#F7F4ED] hover:bg-[#1F3327]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi Kami</span>
                </Link>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
