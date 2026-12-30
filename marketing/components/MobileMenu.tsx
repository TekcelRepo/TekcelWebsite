"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "../site";
import { LineButton } from "./LineButton";
import { NavLink } from "./NavLink";

const ITEM = "block border-b border-line py-3 font-semibold";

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
        className="-mr-2 flex size-12 items-center justify-center text-fg"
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
        className="absolute inset-x-[7.5%] top-full z-50 mt-2 max-h-[calc(100dvh-110px)] overflow-y-auto overscroll-contain rounded-3xl border border-line bg-card p-4 text-fg shadow-xl sm:left-auto sm:w-96"
      >
        <ul>
          {nav.map((item) => (
            <li key={item.label}>
              {item.button ? (
                <LineButton href={item.href ?? "/"} on="white" filled={item.button === "solid"} className="mt-4 w-full">{item.label}</LineButton>
              ) : item.href ? (
                <NavLink href={item.href} className={`${ITEM} px-4 ${item.children ? "bg-alt" : ""}`} activeClassName="text-accent">
                  {item.label}
                </NavLink>
              ) : (
                <span className={`${ITEM} bg-alt px-4`}>{item.label}</span>
              )}
              {item.children && (
                <ul className="pl-6">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <NavLink href={c.href} className={`${ITEM} px-4`} activeClassName="text-accent">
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
