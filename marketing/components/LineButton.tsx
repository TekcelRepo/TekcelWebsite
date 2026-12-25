import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export type ButtonTone = "white" | "black" | "blackInverted" | "red" | "redInverted";

/** `on` is the colour of the background the button sits on. */
export function LineButton({ href, on, arrow, children }: { href: string; on: ButtonTone; arrow?: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn group/button ${on.startsWith("red") ? "btn-on-red" : ""}`}>
      <span>{children}</span>
      {arrow && <FiArrowRight aria-hidden className="size-[18px] shrink-0 transition-transform group-hover/button:translate-x-1" />}
    </Link>
  );
}

export function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className="btn min-w-44 cursor-pointer disabled:opacity-50">
      {pending ? "Sending…" : "Submit"}
    </button>
  );
}
