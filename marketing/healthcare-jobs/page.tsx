import Link from "next/link";
import { FaBriefcase, FaCommentDots, FaFlask, FaLocationPin, FaPrescriptionBottle, FaStar, FaStethoscope } from "react-icons/fa6";
import { Audience } from "../components/Audience";
import { InfoCards, InfoHeading } from "../components/InfoCards";
import { LineButton } from "../components/LineButton";
import { SplitHero } from "../components/Modern";
import { JobSearch } from "../jobs/JobSearch";
import { pageMetadata } from "../seo";
import { careersEmail } from "../site";

const FULL = "mx-auto w-[88.9%] max-w-[1600px]";
const resume = { label: "Send Your Resume", href: `mailto:${careersEmail}` };

export const metadata = pageMetadata({
  title: "Healthcare Jobs - Tekcel",
  description: "Explore contract, travel, local and permanent healthcare roles with hospitals, clinics, laboratories and care facilities across the United States.",
  path: "/healthcare-jobs/",
});

const specialties = [
  { icon: FaStethoscope, title: "Nursing", text: "RN, LPN/LVN, CNA and specialty nurses for ICU, ER, OR, PACU, L&D, telemetry, behavioral health and home health." },
  { icon: FaPrescriptionBottle, title: "Allied Health", text: "Surgical techs, sterile processing, respiratory therapists, imaging technologists, cath lab and medical assistants." },
  { icon: FaFlask, title: "Laboratory", text: "MLS, MLT, MT, CLS, phlebotomists, histotechnologists and lab technicians for clinical labs everywhere." },
  { icon: FaCommentDots, title: "Therapy & Rehab", text: "PT, PTA, OT, COTA and SLP professionals helping patients recover movement, independence and communication." },
];

const engagements = [
  { icon: FaBriefcase, title: "Travel Assignments", text: "13-week and longer assignments across the U.S. with housing guidance and license support where required." },
  { icon: FaLocationPin, title: "Local & Per Diem", text: "Local contracts and PRN shifts near home — flexible coverage that fits your schedule." },
  { icon: FaStar, title: "Contract-to-Hire & Direct Hire", text: "Trial a facility before committing, or step straight into a permanent role with a health system near you." },
];

export default function HealthcareJobsPage() {
  return (
    <>
      <SplitHero
        title="Healthcare Jobs"
        text="Explore contract, travel, local and permanent healthcare roles with hospitals, clinics, laboratories and care facilities across the United States. Browse by specialty below — or send us your resume and our recruiters will match you to openings that fit."
        buttons={[resume, { label: "Browse by Specialty", href: "#specialties" }]}
        on="black"
        trust={["Contract, travel, local & permanent openings across the United States", "No fees for candidates — ever"]}
        image="/images/photos/healthcare-staffing-hero.jpg"
        alt="Team of healthcare professionals in a hospital corridor"
        className="bg-ink"
      />
      <JobSearch category="healthcare" text="Search current healthcare openings by keyword, specialty or location — apply in one click." />
      <section id="specialties" className="bg-ink py-14 lg:py-[90px]">
        <div className={FULL}>
          <InfoHeading title="Browse by Specialty" text="We place professionals across four core specialties. Select yours to see the roles and facilities we staff." tone="text-white" />
          <InfoCards items={specialties} />
          <div className="pt-8 text-center"><LineButton href="/healthcare-staffing/" on="black">See All Specialties We Staff</LineButton></div>
        </div>
      </section>
      <section className="bg-paper py-14 lg:py-[90px]">
        <div className={FULL}>
          <InfoHeading title="Choose Your Engagement Type" text="Whether you want the freedom of travel, the stability of a local contract or a permanent home, we have a path for you." />
          <InfoCards items={engagements} className="bg-[#f6f5f3]" />
        </div>
      </section>
      <Audience
        title="Ready for Your Next Assignment?"
        text="Join the Tekcel talent network and be first in line for new openings."
        items={[
          { icon: FaStethoscope, title: "For Healthcare Professionals", text: "Send your resume and specialty — a recruiter will reach out with matching openings.", button: resume },
          {
            icon: FaBriefcase,
            title: "For Healthcare Employers",
            text: "Need staff instead? Request healthcare talent, or post a job opening directly.",
            button: { label: "Request Healthcare Talent", href: "/request-talent/" },
            // The old employer portal is not migrated; openings are sent through the request form.
            extra: <p className="pt-4 font-bold text-white"><Link href="/request-talent/" className="hover:underline">Post a Job Opening →</Link></p>,
          },
        ]}
      />
    </>
  );
}
