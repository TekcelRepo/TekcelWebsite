"use client";

import { useEffect, useState } from "react";

/** Background video for desktops only, added after the page has loaded; phones keep the still image. */
export function HeroVideo() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const wanted = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
    if (!wanted) return;
    const start = () => setShow(true);
    if (document.readyState === "complete") {
      const id = setTimeout(start);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  if (!show) return null;
  return <video aria-hidden autoPlay muted loop playsInline src="/images/home/hero.mp4" className="absolute inset-0 size-full object-cover object-top" />;
}
