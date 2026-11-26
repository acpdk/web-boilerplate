export interface PostalAddress {
  street: string;
  postalCode: string;
  locality: string;
  region: string;
  country: string;
}

export interface Organization {
  legalName: string;
  taxId: string;
  registry: string;
  address: PostalAddress;
  email: string;
  phone?: string;
}

export interface AiPolicy {
  search: boolean;
  training: boolean;
}

export interface ConsentPolicy {
  purposes: readonly string[];
  gpcPurposes: readonly string[];
}

export interface Site {
  name: string;
  organization: Organization;
  supervisoryAuthority: { name: string; url: string };
  securityContact: string;
  privacyPolicyVersion: string;
  ai: AiPolicy;
  consent: ConsentPolicy;
  sameAs: readonly string[];
  themeColor: string;
}
