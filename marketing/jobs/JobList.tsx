"use client";

import Link from "next/link";
import { useState } from "react";
import { FaArrowRight, FaBriefcase, FaLocationDot, FaUsers } from "react-icons/fa6";
import type { Job } from "./jobs";

const EMPTY = { keywords: "", location: "", remote: false };
const INPUT = "w-full rounded-[10px] border border-[#e1e4ea] bg-[#f6f7f9] px-4 py-3 text-base leading-[1.3] text-[#111418] placeholder:text-[#5d6470]";
const has = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());
const CHIP = "inline-flex items-center gap-1.5 rounded-full bg-[#f1f3f6] px-3 py-1 text-sm font-medium text-[#3a404b]";
// Fixed locale and zone, so server and browser print the same date.
const posted = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState(EMPTY);
  const found = jobs.filter((j) => has(`${j.title} ${j.type} ${j.department} ${j.summary}`, query.keywords) && has(j.location, query.location) && (!query.remote || j.remote));

  return (
    <>
      <form
        className="rounded-2xl border border-[#2b303a] bg-[#1c2029] p-5 text-white"
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          setQuery({ keywords: String(d.get("keywords")), location: String(d.get("location")), remote: d.has("remote") });
        }}
        onReset={() => setQuery(EMPTY)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="keywords" aria-label="Keywords" placeholder="Keywords" className={INPUT} />
          <input name="location" aria-label="Location" placeholder="Location" className={INPUT} />
        </div>
        <label className="flex items-center gap-2.5 py-4 text-sm font-medium text-mist">
          <input type="checkbox" name="remote" className="size-4 accent-brand" />
          Remote positions only
        </label>
        <button type="submit" className="w-full cursor-pointer rounded-[10px] bg-brand px-6 py-3 text-[15px] font-bold hover:bg-brand-dark">Search Jobs</button>
        <div className="flex justify-between pt-3 text-[13px] text-mist">
          <p role="status">Search completed. Found {found.length} matching records.</p>
          <button type="reset" className="cursor-pointer font-bold text-[#ff6a57]">Reset</button>
        </div>
      </form>
      {found.length ? (
        <ul className="space-y-4 pt-6">
          {found.map((j) => (
            <li key={j.href}>
              <Link
                href={j.href}
                className="group block rounded-2xl border border-[#e1e4ea] bg-white p-6 no-underline transition hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_14px_34px_rgba(17,20,24,0.08)] sm:p-7"
              >
                {j.department && <p className="pb-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">{j.department}</p>}
                <h3 className="text-xl font-extrabold text-ink sm:text-2xl">{j.title}</h3>
                <div className="flex flex-wrap gap-2 pt-3">
                  {j.location && (
                    <span className={CHIP}>
                      <FaLocationDot className="text-brand" aria-hidden /> {j.location}
                    </span>
                  )}
                  {j.type && (
                    <span className={CHIP}>
                      <FaBriefcase className="text-brand" aria-hidden /> {j.type}
                    </span>
                  )}
                  {j.openings > 1 && (
                    <span className={CHIP}>
                      <FaUsers className="text-brand" aria-hidden /> {j.openings} openings
                    </span>
                  )}
                  {j.salary && <span className="inline-flex items-center rounded-full bg-[#fdecea] px-3 py-1 text-sm font-bold text-brand-dark">{j.salary} / month</span>}
                </div>
                {j.summary && <p className="line-clamp-2 pt-4 text-[#4a505c]">{j.summary}</p>}
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#eef0f3] pt-4">
                  <span className="text-sm text-[#7a808c]">Posted {posted(j.postedAtISO)}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-brand-dark">
                    View &amp; Apply <FaArrowRight className="transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-b border-[#eee] px-4 py-5 text-[#5d6470]">There are no listings matching your search.</p>
      )}
    </>
  );
}
