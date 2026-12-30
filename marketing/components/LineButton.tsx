import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const ON_LIGHT = "text-fg [--line-a:var(--color-brand)] [--line-b:var(--color-fg)]";
const ON_RED = "text-white [--line-a:#fff] [--line-b:var(--color-fg)]";
const FILLED = "line-button-filled text-white [--line-a:var(--color-solid)] [--line-b:var(--color-fg)]";
export type ButtonTone = "white" | "black" | "blackInverted" | "red" | "redInverted";

type Props = { href: string; on: ButtonTone; arrow?: boolean; filled?: boolean; className?: string; children: React.ReactNode };

/** `on` is the background the button sits on; only red ones need other colours here. `filled` is for the main action. */
export function LineButton({ href, on, arrow, filled, className = "", children }: Props) {
  const tone = filled ? FILLED : on.startsWith("red") ? ON_RED : ON_LIGHT;
  return (
    <Link href={href} className={`line-button group/button ${tone} ${arrow ? "text-[15px] font-bold!" : ""} ${className}`}>
      {children}
      {arrow && <FiArrowRight aria-hidden className="ml-2.5 inline size-[18px] align-[-4px] transition-transform group-hover/button:translate-x-1" />}
    </Link>
  );
}

export function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={`line-button cursor-pointer disabled:opacity-50 ${ON_LIGHT}`}>
      {pending ? "Sending…" : "Submit"}
    </button>
  );
}
