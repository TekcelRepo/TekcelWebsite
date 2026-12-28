"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const EFFECTS: Record<string, Keyframe[]> = {
  rise: [{ opacity: 0, transform: "translateY(56px)" }, {}],
  wipe: [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }],
  fade: [{ opacity: 0 }, {}],
};

/**
 * Plays the entry animation of elements marked with data-reveal="rise | wipe | fade" when they scroll into view.
 * Optional data-reveal-delay is in milliseconds;
 * it is for items in a row, so it is ignored on narrow screens where they are stacked.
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
          const { reveal = "fade", revealDelay = 0 } = (target as HTMLElement).dataset;
          target.animate(EFFECTS[reveal], { duration: 900, delay: innerWidth < 1024 ? 0 : +revealDelay, easing: "cubic-bezier(.2, .7, .1, 1)", fill: "backwards" });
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
