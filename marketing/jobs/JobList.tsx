"use client";

import Link from "next/link";
import { useState } from "react";
import type { Job } from "./jobs";

const EMPTY = { keywords: "", location: "", remote: false };
const INPUT = "w-full rounded-2xl border border-line bg-card px-4 py-3 text-base leading-[1.3] text-muted placeholder:text-muted";
const has = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());

export function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState(EMPTY);
  const found = jobs.filter((j) => has(`${j.title} ${j.type}`, query.keywords) && has(j.location, query.location) && (!query.remote || j.remote));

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
        <ul className="divide-y divide-line pt-4">
          {found.map((j) => (
            <li key={j.href}>
              <Link href={j.href} className="flex flex-wrap justify-between gap-2 px-4 py-5 hover:bg-alt">
                <span className="font-bold">{j.title}</span>
                <span className="text-muted">{j.location} · {j.type}</span>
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
