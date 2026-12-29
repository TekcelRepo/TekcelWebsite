import Link from "next/link";
import { FaEnvelope, FaShieldHalved } from "react-icons/fa6";
import { SideCards } from "../components/InfoCards";
import { careersEmail } from "../site";
import { JobList } from "./JobList";
import { type Job, getJobs } from "./jobs";

/** "Search Live Openings" block. */
export async function JobSearch({ category, text }: { category: Job["category"]; text: string }) {
  const jobs = await getJobs();
  return (
    <section className="bg-white py-14 lg:py-[90px]">
      <div className="mx-auto grid w-[88.9%] max-w-[1600px] gap-10 lg:grid-cols-[2.2fr_1fr] lg:gap-[70px]">
        <div>
          <h2 className="pb-3 text-[34px] font-extrabold sm:text-[44px]">Search Live Openings</h2>
          <p className="pb-8 text-lg">{text}</p>
          <JobList jobs={jobs.filter((j) => j.category === category)} />
        </div>
        <SideCards
          items={[
            {
              icon: FaEnvelope,
              title: "Don't wait for the feed",
              text: <>Email your resume to <a href={`mailto:${careersEmail}`}>{careersEmail}</a> — our recruiters review every submission and match you to current openings first.</>,
            },
            {
              icon: FaShieldHalved,
              title: "Fee-free, always",
              text: <>Every Tekcel role is fee-free for candidates. Watch out for <Link href="/recruitment-fraud-alert/">recruitment fraud</Link> — verify any offer with us.</>,
            },
          ]}
        />
      </div>
    </section>
  );
}
