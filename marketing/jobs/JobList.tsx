"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiBriefcase, FiMapPin, FiUsers } from "react-icons/fi";
import type { Job } from "./jobs";

const EMPTY = { keywords: "", location: "", remote: false };
const INPUT = "w-full rounded-2xl border border-line bg-card px-4 py-3 text-base leading-[1.3] text-muted placeholder:text-muted";
const has = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());
const CHIP = "inline-flex items-center gap-1.5 rounded-full bg-alt px-3 py-1 text-sm font-medium text-fg";
// Fixed locale and zone, so server and browser print the same date.
const posted = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState(EMPTY);
  const found = jobs.filter((j) => has(`${j.title} ${j.type} ${j.department} ${j.summary}`, query.keywords) && has(j.location, query.location) && (!query.remote || j.remote));

  return (
    <>
      <form
        className="rounded-[28px] border border-line bg-deep p-6"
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
        <label className="flex items-center gap-2.5 py-4 text-sm font-medium text-deep-muted">
          <input type="checkbox" name="remote" className="size-4 accent-brand" />
          Remote positions only
        </label>
        <button type="submit" className="w-full cursor-pointer rounded-[10px] bg-solid px-6 py-3.5 font-bold text-white transition-colors hover:bg-solid-hover">Search Jobs</button>
        <div className="flex justify-between pt-3 text-[13px] text-deep-muted">
          <p role="status">Search completed. Found {found.length} matching records.</p>
          <button type="reset" className="cursor-pointer font-bold text-accent">Reset</button>
        </div>
      </form>
      {found.length ? (
        <ul className="space-y-4 pt-6">
          {found.map((j) => (
            <li key={j.href}>
              <Link
                href={j.href}
                className="group block card p-6 sm:p-7"
              >
                {j.department && <p className="pb-1 text-xs font-bold tracking-[0.12em] text-accent uppercase">{j.department}</p>}
                <h3 className="text-xl font-extrabold sm:text-2xl">{j.title}</h3>
                <div className="flex flex-wrap gap-2 pt-3">
                  {j.location && (
                    <span className={CHIP}>
                      <FiMapPin className="text-brand" aria-hidden /> {j.location}
                    </span>
                  )}
                  {j.type && (
                    <span className={CHIP}>
                      <FiBriefcase className="text-brand" aria-hidden /> {j.type}
                    </span>
                  )}
                  {j.openings > 1 && (
                    <span className={CHIP}>
                      <FiUsers className="text-brand" aria-hidden /> {j.openings} openings
                    </span>
                  )}
                  {j.salary && <span className="inline-flex items-center rounded-full bg-tint px-3 py-1 text-sm font-bold text-accent">{j.salary} / month</span>}
                </div>
                {j.summary && <p className="line-clamp-2 pt-4 text-muted">{j.summary}</p>}
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <span className="text-sm text-muted">Posted {posted(j.postedAtISO)}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-accent">
                    View &amp; Apply <FiArrowRight className="transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-b border-line px-4 py-5 text-muted">There are no listings matching your search.</p>
      )}
    </>
  );
}
