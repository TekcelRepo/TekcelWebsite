"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Logo = { name: string; src: string };
const COPIES = [0, 1, 2]; // the middle copy is the real one, its neighbours make the loop endless

/** Moves by one logo every 3 seconds, like on the original site; can also be swiped. A click opens the logo in a popup. */
export function LogoCarousel({ logos }: { logos: Logo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const popup = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState<Logo>(logos[0]);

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
      if (!visible || document.hidden || still.matches || popup.current?.open || el.matches(":hover")) return;
      el.scrollTo({ left: (Math.round(el.scrollLeft / step()) + 1) * step(), behavior: "smooth" });
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(settle);
      observer.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [logos.length]);

  const open = (logo: Logo) => {
    setOpened(logo);
    popup.current?.showModal();
  };

  return (
    <>
      <ul ref={track} data-reveal="fade" className="flex snap-x snap-mandatory overflow-x-auto pt-7 [scrollbar-width:none]">
        {COPIES.flatMap((copy) =>
          logos.map((l) => (
            <li key={`${copy}-${l.name}`} aria-hidden={copy !== 1} className="w-full shrink-0 snap-start px-2.5 sm:w-1/2 lg:w-1/4">
              <button type="button" tabIndex={copy === 1 ? 0 : -1} onClick={() => open(l)} className="mx-auto block w-full max-w-[260px] cursor-pointer rounded-3xl border border-line bg-white px-6 py-7 transition-shadow hover:shadow-lg">
                <Image src={l.src} alt={copy === 1 ? l.name : ""} width={320} height={104} sizes="260px" className="w-full" />
              </button>
            </li>
          )),
        )}
      </ul>
      <dialog
        ref={popup}
        aria-label={opened.name}
        onClick={() => popup.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent backdrop:bg-[#0b0b0b]/80 open:flex open:items-center open:justify-center"
      >
        <div className="relative bg-card shadow-[0_0_8px_rgba(0,0,0,.6)]">
          <button type="button" aria-label="Close" className="absolute right-0 bottom-full flex size-11 cursor-pointer items-center justify-center text-[36px] leading-none text-white">×</button>
          <Image src={opened.src} alt={opened.name} width={320} height={104} unoptimized className="w-[320px] max-w-[80vw]" />
        </div>
      </dialog>
    </>
  );
}
