"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const START: Record<string, string> = { left: "translateX(-20%)", right: "translateX(20%)", grow: "scale(.9)", fade: "none" };

/**
 * Plays the entry animation of elements marked with data-reveal="left | right | grow | fade" when they scroll into view.
 * Optional data-reveal-delay and data-reveal-duration are in milliseconds;
 * the delay is for items in a row, so it is skipped on narrow screens where they are stacked.
 * Without JavaScript or with reduced motion everything is simply visible.
 */
export function Reveal() {
  const pathname = usePathname();
  const played = useRef(new WeakSet<Element>());
  const firstLoad = useRef(true);

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          played.current.add(target);
          const { reveal = "fade", revealDelay = 0, revealDuration = 1000 } = (target as HTMLElement).dataset;
          target.animate([{ opacity: 0, transform: START[reveal] }, {}], { duration: +revealDuration, delay: innerWidth < 1024 ? 0 : +revealDelay, easing: "ease-in-out", fill: "backwards" });
          target.classList.remove("reveal-wait");
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (played.current.has(el)) continue;
      // What the visitor already sees on the first load must not disappear.
      if (firstLoad.current && el.getBoundingClientRect().top < innerHeight) {
        played.current.add(el);
        continue;
      }
      el.classList.add("reveal-wait");
      observer.observe(el);
    }
    firstLoad.current = false;
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
