// Content structures for the Ethos.com landing page clone.

export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

export interface AwardBadge {
  title: string; // e.g. "Best"
  subtitle: string; // e.g. "TERM LIFE"
  /** Logo rendered under the laurel — either an image src or a known brand key. */
  logo: "business-insider" | "estate-planning" | "forbes";
}

/** Large featured testimonial card in the carousel (e.g. Boomer Esiason). */
export interface FeaturedTestimonial {
  name: string;
  role: string;
  quote: string;
  image: string; // person photo
  stars: number; // out of 5
}

/** Small Trustpilot / Google review card. */
export interface ReviewCard {
  source: "trustpilot" | "google";
  logo: string; // svg src
  rating: string; // e.g. "4.8/5"
  reviewCount: string; // e.g. "4,000+ reviews"
  quote: string;
  author: string; // e.g. "Lea W."
}

export interface ValueProp {
  icon: string; // svg src
  title: string;
}

export interface HowItWorksStep {
  index: string; // e.g. "1/3"
  label: string; // e.g. "Answer online questions (no med exam)"
}

export interface ComparisonRow {
  label: string;
  ethos: boolean;
  traditional: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // svg/png src
}
