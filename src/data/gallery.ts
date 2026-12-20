import type { GalleryItem } from "@/types/gallery";

/**
 * Galeri Dokumentasi Resmi Perusahaan.
 *
 * ATURAN KETAT:
 * Hanya isi daftar ini dengan foto asli kegiatan perusahaan (keberangkatan,
 * pelatihan, pelepasan pekerja, kegiatan kantor) yang telah memperoleh
 * persetujuan publikasi dari pihak terkait dan tidak menampilkan KTP, paspor,
 * tiket dengan data pribadi, atau dokumen sensitif.
 *
 * DILARANG keras menggunakan foto stok atau gambar AI sebagai bukti kegiatan perusahaan.
 * Selama array ini kosong, halaman /galeri dan homepage akan menampilkan
 * empty state yang jujur dan rapi.
 */
export const galleryItems: GalleryItem[] = [];
