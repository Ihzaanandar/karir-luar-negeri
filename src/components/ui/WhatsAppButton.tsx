import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { getWhatsAppHref, type WhatsAppContext } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  context: WhatsAppContext;
  label?: string;
  unconfiguredLabel?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  context,
  label = "Hubungi via WhatsApp",
  unconfiguredLabel = "Informasi Kontak Resmi",
  variant = "primary",
  className,
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = getWhatsAppHref(context);

  const baseStyles = cn(
    "inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-200",
    fullWidth && "w-full",
    variant === "primary" &&
      "bg-[#263B2D] text-[#F7F4ED] hover:bg-[#1F3327] active:bg-[#192A20]",
    variant === "secondary" &&
      "bg-[#E8E1D5] text-[#292A26] hover:bg-[#DDD7CA]",
    variant === "outline" &&
      "border border-[#263B2D] bg-transparent text-[#263B2D] hover:bg-[#263B2D] hover:text-[#F7F4ED]",
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseStyles}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link
      href="/kontak"
      className={baseStyles}
      title="Nomor WhatsApp resmi perusahaan sedang menunggu konfirmasi"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{unconfiguredLabel}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
    </Link>
  );
}
