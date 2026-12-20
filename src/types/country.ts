export interface OfficialSource {
  label: string;
  url: string;
}

export interface DestinationCountry {
  slug: string;
  name: string;
  officialName: string;
  region: string;
  heroImage: string;
  heroImageAlt: string;
  programConfirmedByCompany: boolean;
  shortDescription: string;
  description: string;
  generalInfo: {
    capital: string;
    language: string;
    currency: string;
    timezone: string;
    climate: string;
  };
  jobSectors: string[];
  workOpportunities: string;
  workCulture: string[];
  laborRegulations: string[];
  healthAndSafety: string[];
  transportation: string;
  embassyInfo: {
    name: string;
    address: string;
    phone: string | null;
    website: string;
  };
  officialSources: OfficialSource[];
  lastReviewedAt: string;
}
