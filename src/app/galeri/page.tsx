import { Camera } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata = buildMetadata({
  title: "Galeri Dokumentasi Perusahaan",
  description:
    "Dokumentasi asli keberangkatan, pelatihan, pelepasan pekerja, dan kegiatan resmi perusahaan yang telah memperoleh persetujuan publikasi.",
  path: "/galeri",
});

export default function GalleryPage() {
  return (
    <div className="bg-[#F7F4ED]">
      <PageHeader
        breadcrumbs={[{ label: "Galeri" }]}
        eyebrow="Dokumentasi Autentik"
        title="Galeri Dokumentasi Perusahaan"
        description="Seluruh foto pada halaman ini wajib berupa dokumentasi asli kegiatan perusahaan yang telah memperoleh persetujuan publikasi serta bebas dari tampilan dokumen pribadi sensitif."
        aside={
          <div className="rounded-2xl border border-[#DDD7CA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4E5842]">
              <Camera className="h-4 w-4 text-[#263B2D]" aria-hidden="true" />
              <span>Standar Publikasi</span>
            </div>
            <p className="mt-2 font-serif text-lg font-semibold text-[#292A26]">
              Zero Stock / Zero AI Photo
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5D57]">
              Tidak menampilkan foto stok maupun data sensitif (KTP, paspor,
              atau tiket pribadi).
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <GalleryClient items={galleryItems} />
      </div>
    </div>
  );
}
