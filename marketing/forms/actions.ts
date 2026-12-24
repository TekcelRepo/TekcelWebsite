"use server";

import { email as companyEmail } from "../site";
import { type Field, type FormId, forms, MAX_RESUME_BYTES, MIN_FILL_MS, RESUME_TYPES, TIME_FIELD, TRAP_FIELD } from "./definitions";

export type FormState = { ok: boolean; message: string } | null;

function problemWith(field: Field, value: FormDataEntryValue | null): string | null {
  if (field.type === "file") {
    if (!(value instanceof File) || value.size === 0) return field.required ? "Please attach your resume." : null;
    if (value.size > MAX_RESUME_BYTES) return "The resume is larger than 3 MB.";
    if (!RESUME_TYPES.some((t) => value.name.toLowerCase().endsWith(t))) return "The resume must be a PDF or DOC file.";
    return null;
  }
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return field.required ? `Please fill in "${field.label}".` : null;
  if (text.length > 5000) return `"${field.label}" is too long.`;
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "Please enter a valid email address.";
  if (field.options && !field.options.includes(text)) return `Please choose a value for "${field.label}".`;
  return null;
}

/** Bots fill in the hidden field, send at once or post without opening the page. */
function looksLikeSpam(data: FormData) {
  return Boolean(data.get(TRAP_FIELD)) || !(Number(data.get(TIME_FIELD)) >= MIN_FILL_MS);
}

export async function submitForm(id: FormId, _previous: FormState, data: FormData): Promise<FormState> {
  if (!Object.hasOwn(forms, id)) return { ok: false, message: "Unknown form." };
  // A real person may be caught by mistake, so the message says what to do.
  if (looksLikeSpam(data)) return { ok: false, message: `Your message was not sent. Please wait a few seconds and try again, or email us at ${companyEmail}.` };
  for (const field of forms[id] as Field[]) {
    const message = problemWith(field, data.get(field.name));
    if (message) return { ok: false, message };
  }
  // TODO: send the email here once the mail service and recipients are chosen.
  // Until then the visitor is told honestly that nothing was sent.
  return { ok: false, message: `Your message was not sent: online forms are not available yet. Please email us at ${companyEmail}.` };
}
