"use client";

import { useEffect, useState } from "react";

/** Background video, added after the page has loaded so that it does not slow the first view. */
export function HeroVideo() {
  const [show, setShow] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wanted = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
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
  return (
    <video
      aria-hidden
      autoPlay
      muted
      loop
      playsInline
      src="/images/home/hero-light.mp4"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}
