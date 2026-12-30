"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FiCheckCircle, FiPaperclip, FiX } from "react-icons/fi";

/**
 * Application form for a vacancy from WeekFox. Sent straight to WeekFox
 * (`applyUrl` from the feed): the candidate lands in the company's
 * recruiting pipeline with their resume, and its recruiters are notified.
 */

const CV_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
const MAX_CV = 5 * 1024 * 1024;
const INPUT = "w-full rounded-2xl border border-[#8b95ad] bg-card px-4 py-3.5 text-base leading-tight text-ellipsis transition-colors placeholder:text-muted hover:border-fg";

function cvMime(file: File): string | null {
  if (CV_TYPES[file.type]) return file.type;
  // Some browsers leave the type empty — go by the extension.
  const ext = file.name.split(".").pop()?.toLowerCase();
  return Object.keys(CV_TYPES).find((m) => CV_TYPES[m] === ext) ?? null;
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(new Error("Couldn't read the file"));
    r.readAsDataURL(file);
  });
}

export function ApplyForm({ applyUrl, jobTitle, companyName }: { applyUrl: string; jobTitle: string; companyName: string }) {
  const [cv, setCv] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function pickFile(file: File | undefined) {
    setError(null);
    if (!file) return;
    if (!cvMime(file)) return setError("The resume must be a PDF or Word file.");
    if (file.size > MAX_CV) return setError("The resume must be smaller than 5 MB.");
    setCv(file);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const val = (k: string) => String(f.get(k) ?? "").trim();
    if (!val("firstName") || !val("lastName")) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) return setError("Please enter a valid email address.");
    if (!val("expectedSalary")) return setError("Please enter your expected salary.");
    if (!cv) return setError("Please attach your resume.");
    if (!f.get("consent")) return setError("Please agree to the processing of your data.");
    setSending(true);
    try {
      const res = await fetch(applyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: val("firstName"),
          lastName: val("lastName"),
          email: val("email"),
          phone: val("phone") || null,
          profileUrl: val("profileUrl") || null,
          expectedSalary: val("expectedSalary"),
          message: val("message") || null,
          cv: { fileName: cv.name, mimeType: cvMime(cv), contentBase64: await toBase64(cv) },
          consent: true,
          website: val("website"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 429) return setError("Too many attempts — please wait a minute and try again.");
      if (!res.ok) return setError(data.error ?? "Something went wrong — please try again.");
      setSent(true);
    } catch {
      setError("We couldn't send your application right now — please try again in a minute.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-[28px] border border-line bg-alt p-8 text-center">
        <FiCheckCircle aria-hidden className="size-10 text-green-700" />
        <h3 className="text-[26px]">Application sent</h3>
        <p className="max-w-md">Thank you! Your application for {jobTitle} has been received. A recruiter will get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[28px] border border-line bg-card p-6 sm:p-9">
      <h3 className="pb-4 text-[26px]">Apply for this job</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="firstName" aria-label="First name" placeholder="First Name *" required maxLength={100} autoComplete="given-name" className={INPUT} />
        <input name="lastName" aria-label="Last name" placeholder="Last Name *" required maxLength={100} autoComplete="family-name" className={INPUT} />
        <input name="email" type="email" aria-label="Email" placeholder="Email *" required maxLength={200} autoComplete="email" className={INPUT} />
        <input name="phone" type="tel" aria-label="Phone number" placeholder="Phone Number" maxLength={25} autoComplete="tel" className={INPUT} />
        <input name="profileUrl" type="text" inputMode="url" aria-label="LinkedIn profile" placeholder="LinkedIn Profile" maxLength={500} className={INPUT} />
        <input name="expectedSalary" aria-label="Expected salary" placeholder="Expected Salary * (e.g. $3,000 / month)" required maxLength={100} className={INPUT} />
        <div className="sm:col-span-2">
          <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => pickFile(e.target.files?.[0])} />
          {cv ? (
            <div className={`${INPUT} flex items-center gap-3`}>
              <FiPaperclip aria-hidden className="shrink-0 text-brand" />
              <span className="min-w-0 flex-1 truncate font-bold">{cv.name}</span>
              <button
                type="button"
                aria-label="Remove file"
                onClick={() => {
                  setCv(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="cursor-pointer p-1"
              >
                <FiX />
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => fileRef.current?.click()} className={`${INPUT} flex cursor-pointer items-center gap-3 border-dashed text-left text-muted`}>
              <FiPaperclip aria-hidden className="shrink-0 text-brand" />
              Upload Resume * (PDF or Word, up to 5 MB)
            </button>
          )}
        </div>
        <textarea name="message" aria-label="Message" placeholder="Message (optional)" rows={4} maxLength={4000} className={`${INPUT} sm:col-span-2`} />
      </div>
      <div aria-hidden className="absolute left-[-9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex cursor-pointer items-start gap-2.5 pt-4 text-sm">
        <input type="checkbox" name="consent" className="mt-1 size-4 shrink-0 accent-brand" />
        <span>
          I agree that {companyName} processes my personal data to consider my application, as described in the{" "}
          <Link href="/privacy-policy/" className="font-bold underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <p role="alert" className={`text-[15px] font-bold text-accent ${error ? "pt-4" : ""}`}>
        {error}
      </p>
      <div className="pt-6 text-center">
        <button type="submit" disabled={sending} className="line-button cursor-pointer text-fg [--line-a:var(--color-brand)] [--line-b:var(--color-fg)] disabled:opacity-50">
          {sending ? "Sending…" : "Submit Application"}
        </button>
      </div>
    </form>
  );
}
