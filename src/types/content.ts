/**
 * content.ts (types)
 * -------------------
 * Shape of every piece of editable content on the site.
 * Keeping these separate from the data itself means TypeScript will
 * flag any missing/mistyped field the moment real client content
 * gets swapped in later.
 */

export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  icon: string; // lucide-react icon name
  eyebrow: string;
  title: string;
  description: string;
}

export interface GiftingItem {
  icon: string;
  title: string;
  description: string;
}

export interface HygieneStandard {
  icon: string;
  title: string;
  description: string;
}

export interface ClientLogo {
  name: string;
}

export interface EmployeeRange {
  label: string;
  value: string;
}

export interface ServiceOption {
  label: string;
  value: string;
}

export interface SocialLink {
  platform: "instagram" | "linkedin" | "facebook" | "whatsapp";
  url: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    address: string;
  };
  social: SocialLink[];
  nav: NavLink[];
  hero: {
    headline: string;
    headlineAccent: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: Stat[];
  };
  clients: {
    heading: string;
    logos: ClientLogo[];
  };
  story: {
    eyebrow: string;
    heading: string;
    body: string;
    badges: { icon: string; label: string }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Service[];
  };
  gifting: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: GiftingItem[];
    cta: string;
  };
  hygiene: {
    eyebrow: string;
    heading: string;
    subheading: string;
    standards: HygieneStandard[];
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    responseTime: string;
    employeeRanges: EmployeeRange[];
    serviceOptions: ServiceOption[];
  };
  footer: {
    tagline: string;
    year: number;
  };
}
