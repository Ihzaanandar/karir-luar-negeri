"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const href = getWhatsAppHref({
    type: "general",
    pageLabel: pathname === "/" ? "Beranda" : pathname,
  });

  if (pathname === "/kontak" && !href) {
    return null;
  }

  const classes =
    "fixed bottom-4 right-4 z-30 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F7F4ED]/25 bg-[#263B2D] px-4 py-2.5 text-sm font-medium text-[#F7F4ED] shadow-md transition-colors hover:bg-[#1F3327] sm:bottom-6 sm:right-6";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi melalui WhatsApp resmi perusahaan"
        className={classes}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Konsultasi WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/kontak"
      aria-label="Buka halaman kontak resmi perusahaan"
      className={classes}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Kontak Resmi</span>
      <span className="sm:hidden">Kontak</span>
    </Link>
  );
}
