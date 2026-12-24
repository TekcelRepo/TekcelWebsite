"use client";

import { useRef } from "react";
import { FiX } from "react-icons/fi";
import { InquiryForm } from "./InquiryForm";

/** "Apply Now" button that opens the application form. */
export function ApplyDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="line-button cursor-pointer text-ink [--line-a:var(--color-brand)] [--line-b:var(--color-ink)]">
        Apply Now
      </button>
      <dialog ref={dialog} aria-label="Apply for this job" className="m-auto max-h-[92dvh] w-[92%] max-w-[640px] rounded-2xl p-6 text-ink backdrop:bg-black/60 sm:p-9">
        <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="float-right cursor-pointer p-1 text-2xl"><FiX /></button>
        <InquiryForm id="application" title="Please fill in the information below" />
      </dialog>
    </>
  );
}
