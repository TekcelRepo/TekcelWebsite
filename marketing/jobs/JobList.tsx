"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import type { Job } from "./jobs";

const EMPTY = { keywords: "", location: "", remote: false };
const INPUT = "w-full rounded-none border border-ink/30 bg-white px-4 py-3.5 text-lg leading-[1.3] placeholder:text-soft";
const has = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());
// Fixed locale and zone, so server and browser print the same date.
const posted = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState(EMPTY);
  const found = jobs.filter((j) => has(`${j.title} ${j.type} ${j.department} ${j.summary}`, query.keywords) && has(j.location, query.location) && (!query.remote || j.remote));

  return (
    <>
      <form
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
        <label className="flex items-center gap-2.5 py-4 text-sm font-medium">
          <input type="checkbox" name="remote" className="size-4 accent-brand" />
          Remote positions only
        </label>
        <button type="submit" className="w-full cursor-pointer bg-signal px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-brand-dark">Search Jobs</button>
        <div className="flex justify-between pt-3 text-base">
          <p role="status">Search completed. Found {found.length} matching records.</p>
          <button type="reset" className="cursor-pointer font-bold text-signal">Reset</button>
        </div>
      </form>
      {found.length ? (
        <ul className="mt-10 border-t border-ink/15">
          {found.map((j) => (
            <li key={j.href}>
              <Link href={j.href} className="group block border-b border-ink/15 py-7 transition-[padding] hover:pl-3">
                {j.department && <p className="pb-2 text-xs font-bold tracking-[0.14em] text-signal uppercase">{j.department}</p>}
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <span className="t3 transition-colors group-hover:text-signal">{j.title}</span>
                  {j.salary && <span className="font-bold text-[#b81d0c]">{j.salary} / month</span>}
                </div>
                <p className="pt-2 text-soft">{[j.location, j.type, j.openings > 1 ? `${j.openings} openings` : ""].filter(Boolean).join(" · ")}</p>
                {j.summary && <p className="line-clamp-2 max-w-3xl pt-3 text-soft">{j.summary}</p>}
                <div className="flex items-center justify-between gap-4 pt-4 text-sm">
                  <span className="text-soft">Posted {posted(j.postedAtISO)}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-signal">
                    View &amp; Apply <FiArrowRight className="transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 border-t border-ink/15 py-6">There are no listings matching your search.</p>
      )}
    </>
  );
}
