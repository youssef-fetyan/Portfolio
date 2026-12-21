export interface PhoneLink {
  readonly display: string;
  readonly tel: string;
  readonly whatsapp: string;
}

export interface FreelanceLinks {
  readonly upwork: string | null;
  readonly khamsat: string | null;
  readonly nafezly: string | null;
}

export interface CvLinks {
  readonly en: string | null;
  readonly ar: string | null;
}

export interface SiteLinks {
  readonly email: string;
  readonly phone: PhoneLink;
  readonly linkedin: string;
  readonly github: string;
  readonly freelance: FreelanceLinks;
  readonly cv: CvLinks;
  readonly repos: Readonly<Record<string, string | null>>;
  readonly powerBiEmbeds: Readonly<Record<string, string | null>>;
}
