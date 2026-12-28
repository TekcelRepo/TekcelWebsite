"use client";

import Link from "next/link";
import { useState } from "react";
import type { Job } from "./jobs";

const EMPTY = { keywords: "", location: "", remote: false };
const INPUT = "w-full rounded-none border-0 border-b-2 border-ink bg-white px-4 py-4 text-lg leading-[1.3] placeholder:text-soft";
const has = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());

export function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState(EMPTY);
  const found = jobs.filter((j) => has(`${j.title} ${j.type}`, query.keywords) && has(j.location, query.location) && (!query.remote || j.remote));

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
        <ul className="mt-10 border-t-2 border-ink">
          {found.map((j) => (
            <li key={j.href}>
              <Link href={j.href} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/25 py-6 transition-[padding,color] hover:pl-3 hover:text-signal">
                <span className="t3">{j.title}</span>
                <span>{j.location} · {j.type}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 border-t-2 border-ink py-6">There are no listings matching your search.</p>
      )}
    </>
  );
}
