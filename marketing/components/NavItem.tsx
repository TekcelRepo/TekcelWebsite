"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Top-level menu item with a dropdown.
 * Mouse: opens on hover (CSS); a click on a link closes it at once, even while the mouse is still over it.
 * Touch: the first tap opens it, a second tap or a tap elsewhere closes it.
 */
export function NavItem({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"open" | "closed" | null>(null);
  const root = useRef<HTMLLIElement>(null);
  const touch = useRef(false);

  useEffect(() => {
    if (state !== "open") return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setState(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [state]);

  return (
    <li
      ref={root}
      data-state={state ?? undefined}
      onPointerDown={(e) => {
        touch.current = e.pointerType !== "mouse";
      }}
      onClickCapture={(e) => {
        const target = e.target as Element;
        const isTopItem = !target.closest("ul ul");
        if (touch.current && isTopItem) {
          if (state !== "open") e.preventDefault(); // show the dropdown first instead of following the link
          setState(state === "open" ? "closed" : "open");
        } else if (target.closest("a")) setState("closed");
        touch.current = false;
      }}
      onMouseLeave={() => setState((s) => (s === "closed" ? null : s))}
      onFocus={() => setState((s) => (s === "closed" ? null : s))}
      onKeyDown={(e) => e.key === "Escape" && setState("closed")}
      className="group relative"
    >
      {children}
    </li>
  );
}
