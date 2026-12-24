import { FaPhone } from "react-icons/fa6";
import { phones } from "../site";

/** "Call us at:" with both phone numbers, on a dark background. */
export function CallUs() {
  return (
    <div className="flex gap-[18px] text-left">
      <span aria-hidden className="icon-grow mt-1 flex size-[42px] shrink-0 items-center justify-center rounded-full border border-white text-xl"><FaPhone /></span>
      <div>
        <h3 className="pb-2.5 text-lg">Call us at:</h3>
        <p className="flex flex-wrap gap-x-2">
          {phones.map((p, i) => (
            <span key={p.href} className="whitespace-nowrap">
              {i > 0 && <span className="hidden pr-2 sm:inline">|</span>}
              <a href={p.href} className="hover:underline">{p.label}</a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
