import { LogoCarousel } from "./LogoCarousel";
import { SectionHeading } from "./SectionHeading";

const LOGOS = [
  { name: "United Healthcare", src: "/images/clients/united-healthcare.png" },
  { name: "Western Governors University", src: "/images/clients/wgu.png" },
  { name: "American Express", src: "/images/clients/american-express.png" },
  { name: "CareFirst", src: "/images/clients/carefirst.png" },
  { name: "Acentra Health", src: "/images/clients/ah.png" },
];

export function Clients() {
  return (
    <section className="px-(--edge) py-14 lg:py-20">
      <SectionHeading title="Our" accent="Clients" text="We’re proud to partner with a diverse range of clients, from startups to established brands." />
      <div className="mt-6"><LogoCarousel logos={LOGOS} /></div>
    </section>
  );
}
