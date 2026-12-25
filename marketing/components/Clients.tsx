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
    <section className="bg-page py-16 lg:py-24">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title="Our" accent="Clients" text="We’re proud to partner with a diverse range of clients, from startups to established brands." />
        <LogoCarousel logos={LOGOS} />
      </div>
    </section>
  );
}
