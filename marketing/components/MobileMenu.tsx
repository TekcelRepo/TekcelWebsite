"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "../site";
import { NavLink } from "./NavLink";

const ITEM = "block border-b border-ink/10 py-3";
const TOP = `${ITEM} font-heading text-[22px] leading-tight font-bold`;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className="xl:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="-mr-2 flex size-12 items-center justify-center text-ink"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
        className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-140px)] overflow-y-auto overscroll-contain border-b border-ink/15 bg-white shadow-[0_14px_34px_rgba(22,22,22,.16)] px-(--edge) pt-3 pb-8"
      >
        <ul>
          {nav.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <NavLink href={item.href} className={TOP} activeClassName="text-brand-dark">
                  {item.label}
                </NavLink>
              ) : (
                <span className={TOP}>{item.label}</span>
              )}
              {item.children && (
                <ul className="pl-5">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <NavLink href={c.href} className={ITEM} activeClassName="font-bold text-brand-dark">
                        {c.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
