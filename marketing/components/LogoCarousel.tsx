"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Logo = { name: string; src: string };
const COPIES = [0, 1, 2]; // the middle copy is the real one, its neighbours make the loop endless

/** Moves by one logo every 3 seconds, like on the original site; can also be swiped. */
export function LogoCarousel({ logos }: { logos: Logo[] }) {
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const step = () => el.scrollWidth / (logos.length * COPIES.length);
    const loop = () => step() * logos.length;
    const jump = (left: number) => el.scrollTo({ left, behavior: "instant" });
    // After a move ends, return to the same logo in the middle copy.
    const recenter = () => {
      const n = Math.round(el.scrollLeft / step());
      if (n < logos.length || n >= logos.length * 2) jump(el.scrollLeft + (n < logos.length ? loop() : -loop()));
    };
    jump(loop());

    let settle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(recenter, 150);
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    let visible = false;
    const observer = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    observer.observe(el);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!visible || document.hidden || still.matches || el.matches(":hover")) return;
      el.scrollTo({ left: (Math.round(el.scrollLeft / step()) + 1) * step(), behavior: "smooth" });
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(settle);
      observer.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [logos.length]);

  return (
    <ul ref={track} data-reveal="fade" className="flex snap-x snap-mandatory overflow-x-auto pt-7 [scrollbar-width:none]">
      {COPIES.flatMap((copy) =>
        logos.map((l) => (
          <li key={`${copy}-${l.name}`} aria-hidden={copy !== 1} className="w-full shrink-0 snap-start px-[25px] sm:w-1/2 lg:w-1/4">
            <Image src={l.src} alt={copy === 1 ? l.name : ""} width={320} height={104} sizes="260px" className="mx-auto w-full max-w-[260px]" />
          </li>
        )),
      )}
    </ul>
  );
}
