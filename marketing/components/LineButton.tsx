import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const TONES = {
  white: "text-ink [--line-a:var(--color-brand)] [--line-b:var(--color-ink)]",
  black: "text-white [--line-a:var(--color-brand)] [--line-b:#fff]",
  blackInverted: "text-white [--line-a:#fff] [--line-b:var(--color-brand)]",
  red: "text-white [--line-a:#fff] [--line-b:var(--color-ink)]",
  redInverted: "text-white [--line-a:var(--color-ink)] [--line-b:#fff]",
};
export type ButtonTone = keyof typeof TONES;

/** `on` is the colour of the background the button sits on. */
export function LineButton({ href, on, arrow, children }: { href: string; on: ButtonTone; arrow?: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={`line-button group/button ${TONES[on]} ${arrow ? "text-[15px] font-bold!" : ""}`}>
      {children}
      {arrow && <FiArrowRight aria-hidden className="ml-2.5 inline transition-transform group-hover/button:translate-x-1 size-[18px] align-[-4px]" />}
    </Link>
  );
}

export function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={`line-button cursor-pointer disabled:opacity-50 ${TONES.white}`}>
      {pending ? "Sending…" : "Submit"}
    </button>
  );
}
