"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const START: Record<string, string> = { left: "translateX(-48px)", right: "translateX(48px)", grow: "translateY(36px)", fade: "none", up: "translateY(48px) scale(.97)" };
const STAGGER = 90;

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
          target.animate([{ opacity: 0, transform: START[reveal], filter: "blur(8px)" }, {}], { duration: +revealDuration, delay: innerWidth < 1024 ? 0 : delay, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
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
