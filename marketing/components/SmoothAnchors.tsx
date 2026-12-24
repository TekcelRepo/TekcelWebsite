"use client";

import { useEffect } from "react";

/** Smooth scrolling for "#section" links only: set for the whole site, it would also animate the Back button. */
export function SmoothAnchors() {
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('a[href^="#"]') || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      root.style.scrollBehavior = "smooth";
      clearTimeout(timer);
      timer = setTimeout(() => (root.style.scrollBehavior = ""), 1500);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, []);

  return null;
}
