export type FaqCategory =
  | "Perusahaan"
  | "Lowongan"
  | "Persyaratan"
  | "Prosedur"
  | "Biaya"
  | "Perlindungan"
  | "Kontak";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  sourceLabel?: string;
  sourceUrl?: string;
}
