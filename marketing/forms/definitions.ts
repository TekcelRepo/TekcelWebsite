export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "textarea" | "select" | "radio" | "file";
  required?: boolean;
  options?: string[];
  wide?: boolean;
  autoComplete?: string;
};

const name: Field[] = [
  { name: "first_name", label: "First Name", required: true, autoComplete: "given-name" },
  { name: "last_name", label: "Last Name", required: true, autoComplete: "family-name" },
];

/** Every form of the site; the server checks submissions against the same list. */
export const forms = {
  contact: [
    ...name,
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "message", label: "Message", type: "textarea", required: true, wide: true },
  ],
  staffing: [
    ...name,
    { name: "email", label: "Business Email", type: "email", required: true, wide: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, wide: true, autoComplete: "tel" },
    { name: "visitor", label: "Just to confirm, are you?", type: "radio", required: true, wide: true, options: ["An employer", "Looking for a job"] },
  ],
  talent: [
    { name: "company_name", label: "Company Name", required: true, autoComplete: "organization" },
    { name: "contact_person", label: "Contact Person", required: true, autoComplete: "name" },
    { name: "email", label: "Business Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    { name: "industry", label: "Industry", type: "select", required: true, options: ["Healthcare", "Technology", "Professional Services"] },
    { name: "job_title", label: "Job Title", required: true },
    { name: "location", label: "Location" },
    { name: "openings_count", label: "Number of Openings" },
    { name: "staffing_model", label: "Staffing Model", type: "select", options: ["Contract", "Travel", "Contract-to-Hire", "Direct Hire", "Per Diem / PRN"] },
    { name: "target_start_date", label: "Target Start Date" },
    { name: "project_notes", label: "Project Notes", type: "textarea", wide: true },
  ],
  application: [
    ...name,
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "linkedin", label: "LinkedIn Profile", wide: true },
    { name: "resume", label: "Upload Resume (PDF/DOC, up to 3 MB)", type: "file", required: true, wide: true },
  ],
} satisfies Record<string, Field[]>;

export type FormId = keyof typeof forms;
/** Spam protection: a field people cannot see, and the time from opening the page to sending. */
export const TRAP_FIELD = "confirm_subject";
export const TIME_FIELD = "elapsed_ms";
export const MIN_FILL_MS = 3000;
export const MAX_RESUME_BYTES = 3_072_000;
export const RESUME_TYPES = [".pdf", ".doc", ".docx"];
