import { Clients } from "../components/Clients";
import { OrganizationJsonLd, pageMetadata } from "../seo";
import { meta } from "./content";
import { About } from "./sections/About";
import { Careers } from "./sections/Careers";
import { ContactCta } from "./sections/ContactCta";
import { Divisions } from "./sections/Divisions";
import { Expertise } from "./sections/Expertise";
import { Healthcare } from "./sections/Healthcare";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";

export const metadata = pageMetadata({ ...meta, path: "/" });

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <About />
      <Divisions />
      <Expertise />
      <Clients />
      <Services />
      <Healthcare />
      <Careers />
      <ContactCta />
    </>
  );
}
