"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Header link that marks the page the visitor is on. */
export function NavLink({ href, className, activeClassName, children }: { href: string; className: string; activeClassName: string; children: React.ReactNode }) {
  const active = usePathname().replace(/\/?$/, "/") === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${className} ${active ? activeClassName : ""}`}>
      {children}
    </Link>
  );
}
