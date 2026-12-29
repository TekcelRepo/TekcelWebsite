import { Clients } from "../components/Clients";
import { pageMetadata } from "../seo";
import { meta } from "./content";
import { About } from "./sections/About";
import { Careers } from "./sections/Careers";
import { ContactCta } from "./sections/ContactCta";
import { Divisions } from "./sections/Divisions";
import { Expertise } from "./sections/Expertise";
import { Healthcare } from "./sections/Healthcare";
import { Hero } from "./sections/Hero";
import { Insights } from "./sections/Insights";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import { Stats } from "./sections/Stats";
import { Stories } from "./sections/Stories";

export const metadata = pageMetadata({ ...meta, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <Stats />
      <About />
      <Divisions />
      <Expertise />
      <Services />
      <Healthcare />
      <Process />
      <Stories />
      <Careers />
      <Insights />
      <ContactCta />
    </>
  );
}
