import { CheckList, Eyebrow, Note, SplitHero, WIDE } from "../components/Modern";
import { InquiryForm } from "../forms/InquiryForm";
import { pageMetadata } from "../seo";
import { email } from "../site";

const lead = "Tell us what you need and our recruiters will get back to you with qualified, pre-screened candidates and a clear plan for filling your open roles — fast.";

export const metadata = pageMetadata({ title: "Request Talent - Tekcel", description: lead, path: "/request-talent/" });

export default function TalentPage() {
  return (
    <>
      <SplitHero
        eyebrow="Request Talent"
        title="Find Your Next Great Hire"
        text={lead}
        trust={["Response within 24 hours", "Pre-screened, qualified candidates", "Healthcare & technology staffing"]}
        image="/images/photos/request-talent-hero.jpg"
        alt="HR manager shaking hands with a job candidate in a bright modern office"
        className="bg-ink"
      />
      <section className="bg-[#f6f5f3] py-16 lg:py-[100px]">
        <div className={`${WIDE} grid items-start gap-12 lg:grid-cols-2 lg:gap-[70px]`}>
          <div>
            <Eyebrow>Employer Inquiry</Eyebrow>
            <h2 className="pb-3 text-[32px] leading-[1.15] font-extrabold sm:text-[44px]">Tell Us What You’re Looking For</h2>
            <p className="text-lg text-[#4a505c]">Share a few details about the role and our recruiters will start matching you to qualified candidates right away.</p>
            <CheckList
              items={[
                "Dedicated recruiter assigned to your request",
                "Pre-screened candidates matched to your requirements",
                "Flexible engagement models: contract, travel, direct hire and more",
                "No cost or obligation to submit an inquiry",
              ]}
            />
            <Note>Prefer to talk it through first? Email us at <a href={`mailto:${email}`} className="font-bold text-[#d42c18] hover:underline">{email}</a>.</Note>
          </div>
          <div className="rounded-[20px] border border-[#e7e9ee] bg-white p-5 sm:p-8">
            <InquiryForm id="talent" title="Employer Inquiry Form" />
          </div>
        </div>
      </section>
    </>
  );
}
