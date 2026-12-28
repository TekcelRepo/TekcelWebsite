"use client";

import { useEffect, useState } from "react";
import { FiChevronUp } from "react-icons/fi";

export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(scrollY > 800);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
      className={`fixed right-0 bottom-[125px] z-30 flex size-10 cursor-pointer items-center justify-center rounded-l-[5px] bg-black/40 text-2xl text-white transition-[opacity,visibility] duration-300 ${shown ? "" : "invisible opacity-0"}`}
    >
      <FiChevronUp aria-hidden />
    </button>
  );
}
