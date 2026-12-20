export type VerificationStatus = "verified" | "pending";

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  legalEntityName: string | null;
  tagline: string;
  siteUrl: string;
  verificationStatus: VerificationStatus;
  logoPath: string;
  contact: {
    whatsappNumber: string | null;
    whatsappDisplay: string | null;
    phone: string | null;
    email: string | null;
    address: string | null;
    city: string | null;
    googleMapsUrl: string | null;
    operationalHours: string | null;
  };
  legalitas: {
    sip3miNumber: string | null;
    nib: string | null;
    licenseStatus: "active" | "pending_verification";
    lastCheckedAt: string | null;
    officialVerificationUrl: string;
    officialVerificationLabel: string;
  };
  socials: SocialLink[];
  analyticsEnabled: boolean;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export interface CompanyService {
  title: string;
  description: string;
  scopeNote: string;
}

export interface CompanyProfile {
  introSummary: string;
  businessField: string;
  history: string[];
  vision: string;
  mission: string[];
  values: CompanyValue[];
  services: CompanyService[];
  strengths: Array<{
    title: string;
    description: string;
    basis: string;
  }>;
  legalitasExplanation: {
    sip3miDefinition: string;
    sip2miDefinition: string;
    verificationGuidance: string;
  };
}
