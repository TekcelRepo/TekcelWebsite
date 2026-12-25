import { FiBookOpen, FiBox, FiBriefcase, FiDollarSign, FiShoppingBag } from "react-icons/fi";
import { LuLandmark } from "react-icons/lu";
import { CardGrid, ModernHeading, RedBand, SplitHero, WIDE } from "../components/Modern";
import { pageMetadata } from "../seo";

const lead = "Tekcel Consulting partners with organizations across a range of industries, applying the same technology expertise and workforce solutions that power our Healthcare and Technology divisions to the sectors where our clients do business.";
const buttons = [{ label: "Talk to Our Team", href: "/contact-us/" }, { label: "Request Talent", href: "/request-talent/" }];

export const metadata = pageMetadata({ title: "Other Industries Served - Tekcel", description: "Tekcel Consulting brings technology expertise and workforce solutions to organizations across a range of industries beyond healthcare and technology.", path: "/other-industries-served/" });

const industries = [
  { icon: FiDollarSign, title: "Financial Services & Insurance", text: "Technology and staffing support for the systems, security, and compliance financial organizations depend on." },
  { icon: FiBox, title: "Manufacturing & Logistics", text: "IT and workforce solutions that keep production, supply chain, and operations systems running smoothly." },
  { icon: FiShoppingBag, title: "Retail & Consumer Goods", text: "Technology and talent support for the platforms and teams behind a great customer experience." },
  { icon: FiBriefcase, title: "Professional & Business Services", text: "Consulting and staffing support tailored to the way professional services firms work and grow." },
  { icon: LuLandmark, title: "Public Sector & Government", text: "Technology and workforce support built around the accountability and process public sector organizations require." },
  { icon: FiBookOpen, title: "Education", text: "IT and staffing solutions that support the systems and people behind modern learning environments." },
];

export default function IndustriesPage() {
  return (
    <>
      <SplitHero
        eyebrow="Industries We Serve"
        title="Other Industries We Serve"
        sub="Beyond Healthcare and Technology"
        text={lead}
        buttons={buttons}
        trust={["IT consulting & staffing", "Flexible engagement models", "Dedicated account support"]}
        image="/images/photos/other-industries-hero.jpg"
        alt="Diverse team of business professionals collaborating"
      />
      <section className="bg-[#f6f5f3] py-16 lg:py-[100px]">
        <div className={WIDE}>
          <ModernHeading eyebrow="Industries" title="Where We Bring Our Expertise" text="From finance to the public sector, our technology consulting and staffing teams adapt to the compliance, timelines, and priorities of your industry." />
          <CardGrid items={industries} cols={3} />
        </div>
      </section>
      <RedBand title="Don’t See Your Industry Listed?" text="Every organization’s technology and staffing needs are different. Tell us about yours and we’ll build a plan around it." buttons={buttons} />
    </>
  );
}
