import { FaPhone } from "react-icons/fa6";
import { phones } from "../site";

/** "Call us at:" with both phone numbers. */
export function CallUs() {
  return (
    <div className="border-t-2 border-current pt-5">
      <h3 className="flex items-center gap-3 pb-2 text-lg"><FaPhone aria-hidden className="text-signal" />Call us at:</h3>
      <p className="t3 flex flex-wrap gap-x-3 gap-y-1">
        {phones.map((p, i) => (
          <span key={p.href} className="whitespace-nowrap">
            {i > 0 && <span className="hidden pr-3 font-normal sm:inline">|</span>}
            <a href={p.href} className="hover:text-signal">{p.label}</a>
          </span>
        ))}
      </p>
    </div>
  );
}
