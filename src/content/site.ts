import type { Localized } from "@/i18n/localized";

/**
 * Single source of truth for organisation-level facts.
 * Swap this module for a CMS/API adapter later — every consumer only reads
 * from the typed shape below, so nothing else has to change.
 */

export const site = {
  name: "WebNews Network",
  legalName: "WebNews Network Pvt. Ltd.",
  /** This corporate site's own domain — not the news platform's. */
  domain: "webnewsnetwork.in",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.webnewsnetwork.in",
  /** The flagship news platform, which lives on its own domain. */
  platform: {
    name: "WebNewsX",
    domain: "webnewsx.com",
    url: "https://www.webnewsx.com",
  },
  founded: "2024",
  /** Name exactly as registered with the Registrar of Companies. */
  registeredName: "WEBNEWS NETWORK PRIVATE LIMITED",
  /** Statutory identifiers — shown wherever the company is formally named. */
  cin: "U63910MH2026PTC475533",
  duns: "312112533",
  /** General enquiries — the default public contact channel. */
  email: "contact@webnewsnetwork.in",
  adsEmail: "contact@webnewsnetwork.in",
  /** Desk-level addresses as published on the contact page. */
  emails: {
    general: "contact@webnewsnetwork.in",
    advertising: "contact@webnewsnetwork.in",
    partnerships: "contact@webnewsnetwork.in",
    careers: "contact@webnewsnetwork.in",
    editorial: "contact@webnewsnetwork.in",
    corporate: "contact@webnewsnetwork.in",
  },
  phone: {
    /** Human-readable form. */
    display: "+91 81235 02595",
    /** E.164, for tel: links and structured data. */
    e164: "+918123502595",
  },
  /** Registered office. `lines` is the display form, the rest feeds schema.org. */
  address: {
    lines: [
      "1702, 17th Floor, Crescenzo Building",
      "Opp. MCA Ground, Bandra Kurla Complex",
      "Bandra (East), Mumbai, Maharashtra 400051",
      "India",
    ],
    street:
      "1702, 17th Floor, Crescenzo Building, Opp. MCA Ground, Bandra Kurla Complex, Bandra (East)",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400051",
  },
  /**
   * Grievance Officer under the IT Rules 2021 and rule 26 of the Companies
   * (Incorporation) Rules. Fill in `name` once the appointment is made — the
   * footer and the grievance page pick it up automatically.
   */
  grievanceOfficer: {
    name: "" as string,
    designation: "Grievance Officer",
  },
  /**
   * Self-regulating body the publisher belongs to under the IT Rules 2021.
   * Leave empty until membership is confirmed; the grievance page adapts.
   */
  selfRegulatoryBody: "" as string,
  country: "India",
  countryCode: "IN",
  /* Core positioning — keep this wording consistent across the whole site. */
  tagline: {
    en: "Building the Future of Digital News",
  } satisfies Localized,
  descriptor: {
    en: "A technology-driven media company connecting people, communities, institutions and businesses through digital journalism.",
  } satisfies Localized,
  /**
   * The canonical brand statement, used in the footer and anywhere the company
   * describes itself in one sentence.
   */
  brandStatement: {
    en: "WebNews Network Pvt. Ltd. is building a technology-driven digital media network where every meaningful story can be discovered, shared and connected to the people who care about it.",
  } satisfies Localized,
  social: {
    facebook: "https://facebook.com/webnews.in",
    instagram: "https://instagram.com/webnews_in",
    x: "https://x.com/webnews_in",
    linkedin: "https://www.linkedin.com/company/webnews-in",
    youtube: "https://www.youtube.com/@webnews_in",
  },
  /** Live product surfaces that sit outside this corporate site. */
  product: {
    newsroom: "https://www.webnewsx.com",
    advertiserRegister: "https://webnews.in/advertiser/register",
    adSlots: "https://webnews.in/advertiser/ad-slots",
    careersApply: "https://www.webnews.in/careers/apply",
  },
} as const;

export type NavItem = {
  href: string;
  label: Localized;
  description?: Localized;
  external?: boolean;
};

export type NavGroup = {
  label: Localized;
  items: NavItem[];
};

/** Home sits outside the grouped nav — it is a destination, not a category. */
export const homeNav: NavItem = {
  href: "/",
  label: { en: "Home" },
};

/** Primary navigation — mirrors the corporate information model. */
export const primaryNav: NavGroup[] = [
  {
    label: { en: "Company" },
    items: [
      {
        href: "/about",
        label: { en: "About us" },
        description: { en: "A new generation of media company" },
      },
      {
        href: "/vision",
        label: { en: "Our vision" },
        description: { en: "Where we are going" },
      },
      {
        href: "/mission",
        label: { en: "Our mission" },
        description: { en: "Make every meaningful story discoverable" },
      },
      {
        href: "/values",
        label: { en: "Our values" },
        description: { en: "The principles behind the network" },
      },
      {
        href: "/trust",
        label: { en: "Our approach to trust" },
        description: { en: "Accuracy, transparency and responsible AI" },
      },
    ],
  },
  {
    label: { en: "Network" },
    items: [
      {
        href: "/platform",
        label: { en: "WebNews platform" },
        description: { en: "News that starts where you are" },
      },
      {
        href: "/network",
        label: { en: "Media ecosystem" },
        description: { en: "One network. Many voices." },
      },
      {
        href: "/local-news",
        label: { en: "Local news network" },
        description: { en: "Making local news visible" },
      },
      {
        href: "/technology",
        label: { en: "Technology" },
        description: { en: "Where journalism meets technology" },
      },
    ],
  },
  {
    label: { en: "Work with us" },
    items: [
      {
        href: "/organizations",
        label: { en: "For organizations" },
        description: { en: "Schools, NGOs, businesses and institutions" },
      },
      {
        href: "/advertise",
        label: { en: "Advertise with us" },
        description: { en: "Reach the right audience" },
      },
      {
        href: "/partnerships",
        label: { en: "Partner with WebNews" },
        description: { en: "Become part of the network" },
      },
      {
        href: "/correspondents",
        label: { en: "Journalists & correspondents" },
        description: { en: "Be the voice of your community" },
      },
      {
        href: "/corporate",
        label: { en: "Investors & corporate" },
        description: { en: "Building for long-term scale" },
      },
    ],
  },
];

/** Flat links that sit to the right of the grouped navigation. */
export const utilityNav: NavItem[] = [
  { href: "/careers", label: { en: "Careers" } },
  { href: "/contact", label: { en: "Contact" } },
];

/**
 * Footer columns — deliberately short. The footer is a compact index of the
 * main destinations, not a second site map; deep links live on the pages.
 */
export const footerNav: NavGroup[] = [
  {
    label: { en: "Company" },
    items: [
      { href: "/about", label: { en: "About Us" } },
      { href: "/vision", label: { en: "Vision" } },
      { href: "/mission", label: { en: "Mission" } },
      { href: "/careers", label: { en: "Careers" } },
      { href: "/contact", label: { en: "Contact" } },
    ],
  },
  {
    label: { en: "Network" },
    items: [
      {
        href: "https://www.webnewsx.com",
        label: { en: "WebNewsX" },
        external: true,
      },
      { href: "/network", label: { en: "Media Ecosystem" } },
      { href: "/local-news", label: { en: "Local News" } },
      { href: "/technology", label: { en: "Technology" } },
      { href: "/correspondents", label: { en: "Correspondents" } },
    ],
  },
  {
    label: { en: "Business" },
    items: [
      { href: "/advertise", label: { en: "Advertise" } },
      { href: "/partnerships", label: { en: "Partnerships" } },
      { href: "/media-kit", label: { en: "Media Kit" } },
      { href: "/corporate", label: { en: "Corporate" } },
    ],
  },
];

export const footerLegalNav: NavItem[] = [
  { href: "/privacy", label: { en: "Privacy" } },
  { href: "/terms", label: { en: "Terms" } },
  { href: "/cookies", label: { en: "Cookies" } },
  { href: "/trust", label: { en: "Editorial Policy" } },
  { href: "/ethics", label: { en: "Code of Ethics" } },
  { href: "/corrections", label: { en: "Corrections" } },
  { href: "/grievance", label: { en: "Grievances" } },
  { href: "/advertising-policy", label: { en: "Advertising Policy" } },
  { href: "/refunds", label: { en: "Refunds" } },
  { href: "/contributor-terms", label: { en: "Contributor Terms" } },
];
