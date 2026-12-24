import type { Metadata } from "next";
import { phones, email, SITE_URL, social } from "./site";

export function pageMetadata({ title, description, path }: { title: string; description?: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: "Tekcel", title, description, url: path },
    twitter: { card: "summary_large_image", site: "@tekcel_inc" },
  };
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Tekcel",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/brand/wordmark-red.png`,
    email,
    telephone: phones[0].label,
    sameAs: [social.x, social.linkedin],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
