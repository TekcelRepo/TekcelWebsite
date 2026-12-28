import { Clients } from "../components/Clients";
import { CtaBand } from "../components/CtaBand";
import { pageMetadata } from "../seo";
import { contact, meta } from "./content";
import { About } from "./sections/About";
import { Careers } from "./sections/Careers";
import { Divisions } from "./sections/Divisions";
import { Expertise } from "./sections/Expertise";
import { Healthcare } from "./sections/Healthcare";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";

export const metadata = pageMetadata({ ...meta, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <Divisions />
      <About />
      <Healthcare />
      <Services />
      <Careers />
      <Expertise />
      <CtaBand {...contact} />
    </>
  );
}
