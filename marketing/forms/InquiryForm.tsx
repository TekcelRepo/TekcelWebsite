"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { SubmitButton } from "../components/LineButton";
import { type FormState, submitForm } from "./actions";
import { type Field, type FormId, forms, RESUME_TYPES, TIME_FIELD, TRAP_FIELD } from "./definitions";

const INPUT = "w-full rounded-2xl border border-[#8b95ad] bg-card px-4 py-3.5 text-base leading-tight transition-colors placeholder:text-muted hover:border-fg";

function Control({ field, id }: { field: Field; id: string }) {
  const label = field.label + (field.required ? " *" : "");
  if (field.type === "radio") {
    return (
      <fieldset>
        <legend className="pb-1 text-sm font-bold">{label}</legend>
        {field.options?.map((o) => (
          <label key={o} className="flex items-center gap-2 py-1">
            <input type="radio" name={field.name} value={o} required={field.required} className="size-4 accent-brand" />
            {o}
          </label>
        ))}
      </fieldset>
    );
  }
  if (field.type === "file") {
    return (
      <>
        <label htmlFor={id} className="block pb-1 text-sm font-bold">{label}</label>
        <input id={id} type="file" name={field.name} required={field.required} accept={RESUME_TYPES.join(",")} className={`${INPUT} border-dashed`} />
      </>
    );
  }
  const common = { id, name: field.name, required: field.required, className: INPUT };
  return (
    <>
      <label htmlFor={id} className="sr-only">{field.label}</label>
      {field.type === "textarea" ? (
        <textarea {...common} rows={5} maxLength={5000} placeholder={label} />
      ) : field.type === "select" ? (
        <select {...common} defaultValue="">
          <option value="" disabled={field.required}>{label}</option>
          {field.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input {...common} type={field.type ?? "text"} placeholder={label} autoComplete={field.autoComplete} />
      )}
    </>
  );
}

export function InquiryForm({ id, title, children }: { id: FormId; title: string; children?: React.ReactNode }) {
  const [state, dispatch, pending] = useActionState<FormState, FormData>(submitForm.bind(null, id), null);
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  return (
    <form
      // Submitting by hand keeps what the visitor typed if something goes wrong.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        data.set(TIME_FIELD, String(Math.round(performance.now() - openedAt.current)));
        startTransition(() => dispatch(data));
      }}
    >
      <h3 className="pb-4 text-[26px]">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {(forms[id] as Field[]).map((f) => (
          <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}><Control field={f} id={`${id}-${f.name}`} /></div>
        ))}
      </div>
      <div aria-hidden className="absolute left-[-9999px]">
        <input name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      {children && <div className="pt-4 text-sm font-bold">{children}</div>}
      <p role="status" className={`text-[15px] font-bold ${state ? "pt-4" : ""} ${state?.ok ? "text-green-800" : "text-accent"}`}>{state?.message}</p>
      <div className="pt-6 text-center"><SubmitButton pending={pending} /></div>
    </form>
  );
}
