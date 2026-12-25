"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

// Blocks open like a shutter: [clip-path, transform] at the start.
const START: Record<string, [string, string]> = {
  left: ["inset(0 100% 0 0)", "translateX(-24px)"],
  right: ["inset(0 0 0 100%)", "translateX(24px)"],
  grow: ["inset(0 0 100% 0)", "translateY(24px)"],
  fade: ["inset(0)", "none"],
  up: ["inset(100% 0 0 0)", "translateY(40px)"],
};
const STAGGER = 110;

/**
 * Plays the entry animation of elements marked with data-reveal="left | right | grow | fade" when they scroll into view.
 * Optional data-reveal-delay and data-reveal-duration are in milliseconds;
 * the delay is for items in a row, so it is skipped on narrow screens where they are stacked.
 * The children of an element marked with data-stagger appear one after another.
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
          const el = target as HTMLElement;
          const inGroup = el.parentElement?.hasAttribute("data-stagger");
          const { reveal = inGroup ? "up" : "fade", revealDelay, revealDuration = 900 } = el.dataset;
          const delay = +(revealDelay ?? (inGroup ? ([...el.parentElement!.children].indexOf(el) % 4) * STAGGER : 0));
          const [clipPath, transform] = START[reveal];
          target.animate([{ opacity: 0, clipPath, transform }, { opacity: 1, offset: 0.4 }, { clipPath: "inset(-20px)" }], { duration: +revealDuration, delay: innerWidth < 1024 ? 0 : delay, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
          target.classList.remove("reveal-wait");
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal], [data-stagger] > *")) {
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
