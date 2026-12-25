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
      className={`fixed right-5 bottom-[110px] z-30 flex size-12 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-2xl text-fg shadow-lg hover:bg-solid hover:text-white transition-[opacity,visibility,background-color,color] duration-300 ${shown ? "" : "invisible opacity-0"}`}
    >
      <FiChevronUp aria-hidden />
    </button>
  );
}
