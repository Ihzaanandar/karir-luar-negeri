export type GalleryCategory =
  | "Keberangkatan"
  | "Pelatihan"
  | "Pelepasan Pekerja"
  | "Kegiatan Perusahaan"
  | "Dokumentasi Lainnya";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  country: string;
  date: string;
  caption: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  isAuthenticCompanyDoc: boolean;
  consentObtained: boolean;
}
