import type { Metadata } from "next";
import { type PagePath, pages, shareImage } from "./pages";
import { email, phones, SITE_URL, social } from "./site";

const SHARE_SIZE = { width: 1200, height: 630 };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: PagePath }): Metadata {
  const image = { url: shareImage(path), ...SHARE_SIZE, type: "image/jpeg", alt: `Tekcel – ${pages[path].name}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: { type: "website", locale: "en_US", siteName: "Tekcel", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", site: "@tekcel_inc", title, description, images: [image] },
  };
}

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Tekcel",
  legalName: "Tekcel Consulting Inc.",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", "@id": `${SITE_URL}/#logo`, url: `${SITE_URL}/images/brand/wordmark-red.png`, caption: "Tekcel" },
  image: { "@id": `${SITE_URL}/#logo` },
  email,
  telephone: phones[0].label,
  address: [
    { "@type": "PostalAddress", streetAddress: "44330 Premier Plaza, #100", addressLocality: "Ashburn", addressRegion: "VA", postalCode: "20147", addressCountry: "US" },
    { "@type": "PostalAddress", streetAddress: "3rd Floor, CoWork Valley, MMS Divya Diamonds Junction, Kavuri Hills Phase 2 Rd", addressLocality: "Hyderabad", postalCode: "500033", addressCountry: "IN" },
  ],
  contactPoint: phones.map((p) => ({ "@type": "ContactPoint", contactType: "customer service", telephone: p.label, email })),
  sameAs: [social.x, social.linkedin],
};

const WEBSITE = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Tekcel", publisher: { "@id": ORGANIZATION["@id"] }, inLanguage: "en-US" };

/** Structured data for search engines: the page, its breadcrumbs, the site and the company. */
export function PageJsonLd({ path, metadata }: { path: PagePath; metadata: Metadata }) {
  const url = SITE_URL + path;
  const { name, published, modified } = pages[path];
  const home = { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` };
  const graph = [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: metadata.title,
      description: metadata.description,
      isPartOf: { "@id": WEBSITE["@id"] },
      about: { "@id": ORGANIZATION["@id"] },
      primaryImageOfPage: { "@type": "ImageObject", url: SITE_URL + shareImage(path), ...SHARE_SIZE },
      datePublished: published,
      dateModified: modified,
      breadcrumb: { "@id": `${url}#breadcrumb` },
      inLanguage: "en-US",
    },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: path === "/" ? [home] : [home, { "@type": "ListItem", position: 2, name, item: url }] },
    WEBSITE,
    ORGANIZATION,
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
