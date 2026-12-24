// Shared by every page: navigation, contacts, footer.
export const SITE_URL = "https://tekcelinc.com";
export const GTM_ID = "GTM-PC3L8FZW";

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  {
    label: "Solutions",
    children: [
      { label: "Cybersecurity", href: "/cyber-strategy/" },
      { label: "Digital Transformation", href: "/tekcel-digital/" },
      { label: "ERP Solutions", href: "/erp-solutions-consulting/" },
      { label: "AI & Data Analytics", href: "/ai-data-analytics/" },
      { label: "IT / Professional Services", href: "/tekcel-professional/" },
    ],
  },
  {
    label: "Staffing Solutions",
    children: [
      { label: "IT Staffing", href: "/staff-augmentation/" },
      { label: "Healthcare Staffing", href: "/healthcare-staffing/" },
      { label: "Professional Staffing", href: "/tekcel-professional/" },
    ],
  },
  {
    label: "Industries",
    children: [
      { label: "Technology", href: "/tekcel-digital/" },
      { label: "Healthcare", href: "/healthcare-staffing/" },
      { label: "Other Industries Served", href: "/other-industries-served/" },
    ],
  },
  {
    label: "Careers",
    href: "/careers/",
    children: [
      { label: "IT Jobs", href: "/careers/" },
      { label: "Healthcare Jobs", href: "/healthcare-jobs/" },
    ],
  },
  { label: "Request Talent", href: "/request-talent/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const email = "info@tekcelinc.com";
export const careersEmail = "careers@tekcelinc.com";
export const phones = [
  { label: "+1 703-297-8427", href: "tel:+17032978427" },
  { label: "+1 703-297-8905", href: "tel:+17032978905" },
];
export const offices = [
  { title: "Virginia, USA:", address: "44330 Premier Plaza, #100, Ashburn, VA , USA – 20147" },
  {
    title: "Hyderabad, India:",
    address: "3rd Floor, CoWork Valley, MMS Divya Diamonds Junction, Kavuri Hills Phase 2 Rd, Hyderabad, India -500033",
  },
];
export const social = {
  linkedin: "https://www.linkedin.com/company/tekcel-consulting-inc",
  x: "https://x.com/tekcel_inc",
};

export const footer = {
  tagline: "Helping you achieve more with less effort through smart, scalable, and future-ready technology solutions.",
  copyright: "Copyright © 2026 Tekcel | All Rights Reserved",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about-us/" },
        { label: "Careers", href: "/careers/" },
        { label: "Contact Us", href: "/contact-us/" },
        { label: "Recruitment Fraud Alert", href: "/recruitment-fraud-alert/" },
      ],
    },
    {
      title: "Technology Solutions",
      links: [
        { label: "Cybersecurity", href: "/cyber-strategy/" },
        { label: "Digital Transformation", href: "/tekcel-digital/" },
        { label: "ERP Solutions", href: "/erp-solutions-consulting/" },
        { label: "IT & Professional Services", href: "/tekcel-professional/" },
      ],
    },
    {
      title: "Staffing Solutions",
      links: [
        { label: "Request Talent", href: "/request-talent/" },
        { label: "IT Staffing", href: "/staff-augmentation/" },
        { label: "Professional Staffing", href: "/tekcel-professional/" },
      ],
    },
    {
      title: "Healthcare",
      links: [
        { label: "Healthcare Staffing", href: "/healthcare-staffing/" },
        { label: "Healthcare Jobs", href: "/healthcare-jobs/" },
      ],
    },
  ],
};
