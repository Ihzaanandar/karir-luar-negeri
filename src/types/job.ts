export type JobPublicationStatus =
  | "draft"
  | "published"
  | "closed"
  | "expired";

export type JobRecruitmentStatus =
  | "terbuka"
  | "seleksi"
  | "ditutup"
  | "kedaluwarsa";

export type JobCategory =
  | "Manufaktur"
  | "Kesehatan & Caregiver"
  | "Perhotelan & Kuliner"
  | "Konstruksi"
  | "Agrikultur"
  | "Jasa & Umum";

export interface JobListing {
  id: string;
  slug: string;
  title: string;
  countrySlug: string;
  country: string;
  location: string;
  category: JobCategory;
  salary: number | null;
  salaryRangeText: string | null;
  currency: string;
  salaryPeriod: string;
  positions: number | null;
  genderRequirement: string | null;
  ageRange: string | null;
  education: string | null;
  experience: string | null;
  languageRequirement: string | null;
  qualification: string;
  description: string;
  responsibilities: string[];
  qualificationsList: string[];
  facilities: string[];
  workingHours: string | null;
  contractDuration: string | null;
  placementCostInfo: string;
  documents: string[];
  sip2miNumber: string | null;
  validUntil: string;
  lastVerifiedAt: string;
  publishedAt: string;
  publicationStatus: JobPublicationStatus;
  recruitmentStatus: JobRecruitmentStatus;
  isReferencePreview?: boolean;
}
